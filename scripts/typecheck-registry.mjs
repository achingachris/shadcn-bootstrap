// Type-checks the registry's component sources in the layout the CLI copies them into:
//   React   registry/*/react/*       -> components/ui/            (tsc, React 19)
//   Vue     registry/<name>/vue/*    -> components/ui/<name>/     (vue-tsc, Vue 3)
//   Angular registry/*/angular/*.ts  -> one flat folder           (ngc, Angular 20, strictTemplates)
// with registry/_lib/utils.ts at lib/utils.ts and `@/*` mapped to the project root.
// Blocks (registry/blocks/<name>/<framework>/*) are checked one block at a time, each staged at
// its install targets with `@/components/ui/*` and `@/lib/*` pointing at that framework's shared
// stage, since two blocks may both ship components/login-form.tsx:
//   React   app/…/page.tsx, components/*          (tsc)
//   Vue     pages/*.vue, components/*.vue          (vue-tsc)
//   Angular app/…/*-page.ts, app/components/*.ts   (ngc, strictTemplates)
// The Bootstrap 5.3 components (registry/_v5) are checked the same way in runs of their own, with
// `bootstrap` resolved to @types/bootstrap. Their manifests say which files are the Bootstrap 6 ones.
//
// Usage: node scripts/typecheck-registry.mjs [react] [vue] [angular]   (default: all three)
//        [--v5]                  only the Bootstrap 5.3 components
//        [--component <name>]…   only those components and their registryDependencies (6, or 5.3 with --v5)
//        [--block <name>]…       only those blocks, and not the shared component runs
// The compilers come from the `typecheck` workspace (typecheck/package.json).
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs, stripVTControlCharacters } from "node:util";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const REGISTRY = join(ROOT, "registry");
const WORKSPACE = join(ROOT, "typecheck");
const FRAMEWORKS = ["react", "vue", "angular"];

const { values: flags, positionals: wanted } = readArgs();
const onlyBlocks = flags.block;
const onlyComponents = flags.component;
if (onlyBlocks.length && (flags.v5 || onlyComponents.length)) usage("--block can't be combined with --v5 or --component: blocks are for Bootstrap 6.");
for (const fw of wanted) {
  if (!FRAMEWORKS.includes(fw)) usage(`Unknown framework "${fw}". Expected any of: ${FRAMEWORKS.join(", ")}.`);
}
const frameworks = wanted.length ? wanted : FRAMEWORKS;
// Everything by default, so CI covers both Bootstrap versions. Blocks need every v6 component.
const majors = flags.v5 ? [5] : onlyBlocks.length || onlyComponents.length ? [6] : [6, 5];

function usage(message) {
  console.error(message);
  process.exit(2);
}

function readArgs() {
  const options = {
    v5: { type: "boolean", default: false },
    component: { type: "string", multiple: true, default: [] },
    block: { type: "string", multiple: true, default: [] },
  };
  try {
    return parseArgs({ options, allowPositionals: true });
  } catch (err) {
    return usage(err.message);
  }
}

// Resolve each compiler's bin script from the typecheck workspace (hoisted or not).
const require = createRequire(join(WORKSPACE, "package.json"));
function bin(pkg, name) {
  let manifest;
  try {
    manifest = require.resolve(`${pkg}/package.json`);
  } catch {
    console.error(`Missing ${pkg}. Run \`npm install\` at the repository root first.`);
    process.exit(2);
  }
  const { bin } = require(manifest);
  return join(dirname(manifest), typeof bin === "string" ? bin : bin[name]);
}
const COMPILERS = {
  react: () => bin("typescript", "tsc"),
  vue: () => bin("vue-tsc", "vue-tsc"),
  angular: () => bin("@angular/compiler-cli", "ngc"),
};

// Stage inside the repo so `react`, `vue`, `@angular/*` and `bootstrap` resolve from node_modules.
// One folder per run keeps concurrent runs apart.
mkdirSync(join(WORKSPACE, ".stage"), { recursive: true });
const RUN = mkdtempSync(join(WORKSPACE, ".stage", "run-"));
const cleanup = () => rmSync(RUN, { recursive: true, force: true });
process.on("exit", cleanup);
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => process.exit(130));

const sources = new Map(); // staged path (relative to RUN) -> registry path (relative to ROOT)
function stage(from, to) {
  const key = relative(RUN, to);
  if (sources.has(key)) {
    throw new Error(`${relative(ROOT, from)} and ${sources.get(key)} both install to ${key}`);
  }
  mkdirSync(dirname(to), { recursive: true });
  cpSync(from, to);
  sources.set(key, relative(ROOT, from));
}

/** The components to check for a Bootstrap major, as a Map of name to manifest. */
function readComponents(major) {
  const dir = major === 5 ? join(REGISTRY, "_v5") : REGISTRY;
  const names = readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith("_") && e.name !== "blocks")
    .map((e) => e.name)
    .sort();
  const found = new Map();
  const visit = (name, from) => {
    if (found.has(name)) return;
    if (!names.includes(name)) usage(`No Bootstrap ${major} component "${name}"${from ? `, which ${from} depends on` : ""}.`);
    const manifest = JSON.parse(readFileSync(join(dir, name, `${name}.json`), "utf8"));
    found.set(name, manifest);
    for (const dep of manifest.registryDependencies) visit(dep, name);
  };
  for (const name of onlyComponents.length ? onlyComponents : names) visit(name);
  return found;
}

const BLOCKS = join(REGISTRY, "blocks");
const blocks = existsSync(BLOCKS)
  ? readdirSync(BLOCKS, { withFileTypes: true })
      .filter((e) => e.isDirectory() && existsSync(join(BLOCKS, e.name, `${e.name}.json`)))
      .filter((e) => (onlyBlocks.length ? onlyBlocks.includes(e.name) : majors.includes(6) && !onlyComponents.length))
      .map((e) => ({ name: e.name, manifest: JSON.parse(readFileSync(join(BLOCKS, e.name, `${e.name}.json`), "utf8")) }))
      .sort((a, b) => a.name.localeCompare(b.name))
  : [];
// A misspelled --block would otherwise check nothing and still exit 0.
const unknownBlocks = onlyBlocks.filter((name) => !blocks.some((b) => b.name === name));
if (unknownBlocks.length) usage(`No such block: ${unknownBlocks.join(", ")}`);

const posix = (path) => path.split(sep).join("/");
const base = posix(relative(RUN, join(WORKSPACE, "tsconfig.base.json")));
// How each framework's tsconfig reads a stage in `dir`, and where the CLI puts its component files.
const CONFIGS = {
  react: (dir) => ({
    compilerOptions: { jsx: "react-jsx", paths: { "@/*": [`./${dir}/*`] } },
    include: [`${dir}/**/*.ts`, `${dir}/**/*.tsx`],
  }),
  vue: (dir) => ({
    compilerOptions: { jsx: "preserve", paths: { "@/*": [`./${dir}/*`] } },
    include: [`${dir}/**/*.ts`, `${dir}/**/*.vue`],
  }),
  angular: (dir) => ({
    compilerOptions: {
      experimentalDecorators: true,
      useDefineForClassFields: false,
      // On in every project `ng new` creates.
      noImplicitOverride: true,
      noImplicitReturns: true,
      noPropertyAccessFromIndexSignature: true,
      paths: {},
    },
    include: [`${dir}/*.ts`],
    angularCompilerOptions: {
      strictTemplates: true,
      strictInjectionParameters: true,
      strictInputAccessModifiers: true,
    },
  }),
};
const TARGETS = {
  react: () => ["components", "ui"],
  vue: (name) => ["components", "ui", name],
  angular: () => [],
};
// node_modules/bootstrap is Bootstrap 6 here, with its own types.
const bootstrap5Types = () => posix(relative(RUN, join(dirname(require.resolve("@types/bootstrap/package.json")), "index.d.ts")));

const componentRuns = [];
for (const major of majors) {
  const components = readComponents(major);
  for (const fw of frameworks) {
    const dir = major === 5 ? `v5-${fw}` : fw;
    for (const [name, manifest] of components) {
      for (const f of manifest.files.filter((f) => f.type === fw)) {
        const from = join(REGISTRY, major === 5 && !f.shared ? "_v5" : "", name, f.path);
        stage(from, join(RUN, dir, ...TARGETS[fw](name), f.path.split("/").at(-1)));
      }
    }
    if (![...sources.keys()].some((key) => key.startsWith(dir + sep))) continue; // nothing for this framework
    if (fw !== "angular") stage(join(REGISTRY, "_lib", "utils.ts"), join(RUN, dir, "lib", "utils.ts"));
    const config = { extends: base, ...CONFIGS[fw](dir) };
    if (major === 5) config.compilerOptions.paths.bootstrap = [bootstrap5Types()];
    writeFileSync(join(RUN, `tsconfig.${dir}.json`), JSON.stringify(config, null, 2));
    componentRuns.push({ label: major === 5 ? `${fw} for Bootstrap 5` : fw, compiler: COMPILERS[fw], config: `tsconfig.${dir}.json`, prefix: dir + sep });
  }
}

// One tsconfig per block and framework: its own files at their install paths, the shared ui and lib.
// Where a file without a target goes (blockDirs in packages/cli/src/project.js), and how each
// framework's tsconfig reads the stage.
const ANGULAR = CONFIGS.angular("angular");
const BLOCK_SETUP = {
  react: {
    parts: "components",
    include: ["ts", "tsx"],
    compilerOptions: (dir) => ({
      jsx: "react-jsx",
      resolveJsonModule: true,
      paths: { "@/components/ui/*": ["./react/components/ui/*"], "@/lib/*": ["./react/lib/*"], "@/*": [`./${dir}/*`] },
    }),
  },
  vue: {
    parts: "components",
    include: ["ts", "vue"],
    compilerOptions: (dir) => ({
      jsx: "preserve",
      paths: { "@/components/ui/*": ["./vue/components/ui/*"], "@/lib/*": ["./vue/lib/*"], "@/*": [`./${dir}/*`] },
    }),
  },
  angular: {
    parts: "app/components",
    include: ["ts"],
    // The CLI rewrites `@/components/…` to relative imports in an Angular project; paths stand in for that here.
    compilerOptions: (dir) => ({
      ...ANGULAR.compilerOptions,
      paths: { "@/components/ui/*": ["./angular/*"], "@/components/*": [`./${dir}/app/components/*`] },
    }),
    extra: { angularCompilerOptions: ANGULAR.angularCompilerOptions },
  },
};

const blockRuns = [];
for (const fw of frameworks) {
  const setup = BLOCK_SETUP[fw];
  for (const { name, manifest } of blocks) {
    const own = manifest.files.filter((f) => f.framework === fw);
    if (!own.length) continue;
    const dir = join(`${fw}-blocks`, name);
    const posixDir = posix(dir);
    for (const f of own) {
      const to = f.target ?? join(setup.parts, f.path.split("/").at(-1));
      stage(join(BLOCKS, name, f.path), join(RUN, dir, to));
    }
    // Next.js declares CSS modules in next-env.d.ts; declare them the same way here.
    if (fw === "react") {
      writeFileSync(
        join(RUN, dir, "css-modules.d.ts"),
        'declare module "*.module.css" {\n  const classes: { readonly [key: string]: string };\n  export default classes;\n}\n',
      );
    }
    const config = `tsconfig.${fw}-block-${name}.json`;
    writeFileSync(
      join(RUN, config),
      JSON.stringify(
        {
          extends: base,
          compilerOptions: setup.compilerOptions(posixDir),
          include: setup.include.map((ext) => `${posixDir}/**/*.${ext}`),
          ...setup.extra,
        },
        null,
        2,
      ),
    );
    blockRuns.push({ label: `${fw} block ${name}`, compiler: COMPILERS[fw], config, prefix: dir + sep });
  }
}

// Compiler output names staged files; point it back at the registry sources instead.
const staged = [...sources.keys()].sort((a, b) => b.length - a.length);
const toSource = (text) => staged.reduce((out, key) => out.split(key).join(sources.get(key)), text);

const runs = onlyBlocks.length ? blockRuns : [...componentRuns, ...blockRuns];

let failed = false;
for (const { label: fw, compiler, config, prefix } of runs) {
  const count = [...sources.keys()].filter((key) => key.startsWith(prefix) && !key.includes(`${sep}lib${sep}`)).length;
  console.log(`\n== ${fw} (${count} files)`);
  // Colour only on a terminal: plain `file(line,col): error TS…` lines let CI annotate the sources.
  // ngc colours its diagnostics regardless of --pretty, so strip them too.
  const tty = Boolean(process.stdout.isTTY);
  const args = [compiler(), "-p", config, "--pretty", String(tty)];
  const result = spawnSync(process.execPath, args, { cwd: RUN, encoding: "utf8" });
  const raw = `${result.stdout ?? ""}${result.stderr ?? ""}`;
  const output = toSource(tty ? raw : stripVTControlCharacters(raw)).trim();
  if (output) console.log(output);
  if (result.error) console.error(result.error.message);
  if (result.status !== 0) {
    failed = true;
    console.log(`✗ ${fw}`);
  } else {
    console.log(`✓ ${fw}`);
  }
}

process.exitCode = failed ? 1 : 0;
