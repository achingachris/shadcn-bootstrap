// Type-checks the registry's component sources in the layout the CLI copies them into:
//   React   registry/*/react/*       -> components/ui/            (tsc, React 19)
//   Vue     registry/<name>/vue/*    -> components/ui/<name>/     (vue-tsc, Vue 3)
//   Angular registry/*/angular/*.ts  -> one flat folder           (ngc, Angular 20, strictTemplates)
// with registry/_lib/utils.ts at lib/utils.ts and `@/*` mapped to the project root.
// Blocks (registry/blocks/<name>/<framework>/*) are each staged in a folder of their own at their
// install targets, with `@/components/ui/*` and `@/lib/*` pointing at that framework's shared stage.
// Two blocks may both ship components/login-form.tsx, so a block's own `@/…` imports are rewritten
// to relative paths inside its folder; that lets one compiler run check many blocks at once
// (TYPECHECK_BLOCKS_PER_RUN per run, default 200) instead of starting a compiler per block. The runs go in
// parallel, one per CPU (TYPECHECK_JOBS):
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
//        [--changed [base]]      only what the changes since `base` (default origin/dev) and the
//                                uncommitted ones can affect (npm run typecheck:changed)
// The compilers come from the `typecheck` workspace (typecheck/package.json).
import { spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { availableParallelism, totalmem } from "node:os";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs, stripVTControlCharacters } from "node:util";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const REGISTRY = join(ROOT, "registry");
const WORKSPACE = join(ROOT, "typecheck");
const FRAMEWORKS = ["react", "vue", "angular"];

const changedBase = takeChanged(process.argv.slice(2));
const { values: flags, positionals: wanted } = readArgs();
const onlyBlocks = flags.block;
const onlyComponents = flags.component;
if (onlyBlocks.length && (flags.v5 || onlyComponents.length)) usage("--block can't be combined with --v5 or --component: blocks are for Bootstrap 6.");
for (const fw of wanted) {
  if (!FRAMEWORKS.includes(fw)) usage(`Unknown framework "${fw}". Expected any of: ${FRAMEWORKS.join(", ")}.`);
}
const frameworks = wanted.length ? wanted : FRAMEWORKS;
if (changedBase !== undefined) {
  if (flags.v5 || onlyComponents.length || onlyBlocks.length) usage("--changed can't be combined with --v5, --component or --block.");
  process.exit(runChanged(changedBase));
}
// Everything by default, so CI covers both Bootstrap versions. Blocks need every v6 component.
const majors = flags.v5 ? [5] : onlyBlocks.length || onlyComponents.length ? [6] : [6, 5];

function usage(message) {
  console.error(message);
  process.exit(2);
}

/**
 * Takes `--changed`, `--changed <base>` or `--changed=<base>` out of the arguments, since its
 * value is optional. Returns the base (origin/dev when none is given), or undefined without it.
 */
function takeChanged(args) {
  const i = args.findIndex((a) => a === "--changed" || a.startsWith("--changed="));
  if (i === -1) return undefined;
  let found = args[i].startsWith("--changed=") ? args[i].slice("--changed=".length) : "";
  const next = args[i + 1];
  const takesNext = !found && next !== undefined && !next.startsWith("-") && !FRAMEWORKS.includes(next);
  if (takesNext) found = next;
  process.argv.splice(2 + i, takesNext ? 2 : 1);
  return found || "origin/dev";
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

/** Files changed since `base` (committed, merge-base diff) and in the working tree, repo-relative. */
function changedFiles(base) {
  const git = (args) => {
    const result = spawnSync("git", args, { cwd: ROOT, encoding: "utf8" });
    if (result.status !== 0) usage(`git ${args.join(" ")} failed:\n${(result.stderr || result.error?.message || "").trim()}`);
    return result.stdout;
  };
  const files = new Set(git(["diff", "--name-only", `${base}...HEAD`]).split("\n").filter(Boolean));
  for (const line of git(["status", "--porcelain", "--untracked-files=all"]).split("\n").filter(Boolean)) {
    // "XY path" or "XY old -> new" for a rename: both sides count.
    for (const path of line.slice(3).split(" -> ")) files.add(path.replace(/^"|"$/g, ""));
  }
  return [...files];
}

/**
 * Works out which runs the changed files need, runs them (each as its own invocation of this
 * script) and returns the exit code. A component change also checks the components that depend
 * on it and the blocks that use any of those; shared inputs mean a full run.
 */
function runChanged(base) {
  const files = changedFiles(base);
  const self = fileURLToPath(import.meta.url);
  const FULL = [/^registry\/_lib\//, /^typecheck\//, /^scripts\/typecheck-registry\.mjs$/, /^package(-lock)?\.json$/];
  const full = files.filter((f) => FULL.some((re) => re.test(f)));
  const run = (args) => spawnSync(process.execPath, [self, ...args], { cwd: ROOT, stdio: "inherit" }).status ?? 1;
  if (full.length) {
    console.log(`--changed: ${full[0]} changed, so everything is checked.`);
    return run(wanted);
  }

  const manifest = (path) => (existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : null);
  const componentNames = (dir) =>
    existsSync(dir)
      ? readdirSync(dir, { withFileTypes: true })
          .filter((e) => e.isDirectory() && !e.name.startsWith("_") && e.name !== "blocks" && existsSync(join(dir, e.name, `${e.name}.json`)))
          .map((e) => e.name)
      : [];
  const v6 = componentNames(REGISTRY);
  const v5 = componentNames(join(REGISTRY, "_v5"));
  const deps = new Map(v6.map((name) => [name, manifest(join(REGISTRY, name, `${name}.json`)).registryDependencies ?? []]));
  const blockNames = existsSync(join(REGISTRY, "blocks"))
    ? readdirSync(join(REGISTRY, "blocks")).filter((name) => existsSync(join(REGISTRY, "blocks", name, `${name}.json`)))
    : [];
  const blockDeps = new Map(blockNames.map((name) => [name, manifest(join(REGISTRY, "blocks", name, `${name}.json`)).registryDependencies ?? []]));

  // Per framework: v6 components, v5 components, blocks.
  const want = Object.fromEntries(frameworks.map((fw) => [fw, { v6: new Set(), v5: new Set(), blocks: new Set() }]));
  // `seg` is what follows the component or block folder: a framework folder checks that framework,
  // the manifest checks all of them, anything else (html/, *.example.html) isn't type-checked.
  const add = (kind, name, seg) => {
    const fws = FRAMEWORKS.includes(seg) ? [seg] : seg === `${name}.json` ? frameworks : [];
    for (const f of fws) want[f]?.[kind].add(name);
  };
  for (const file of files) {
    const parts = file.split("/");
    if (parts[0] !== "registry") continue;
    if (parts[1] === "blocks") {
      if (blockNames.includes(parts[2])) add("blocks", parts[2], parts[3]);
    } else if (parts[1] === "_v5") {
      if (v5.includes(parts[2])) add("v5", parts[2], parts[3]);
    } else if (v6.includes(parts[1])) {
      add("v6", parts[1], parts[2]);
      // A v5 manifest may share this file ("shared": true).
      if (v5.includes(parts[1])) add("v5", parts[1], parts[2]);
    }
  }
  // Components that depend on a changed one (directly or not), and the blocks that use them.
  for (const fw of frameworks) {
    const { v6: comps, blocks } = want[fw];
    for (let grew = true; grew; ) {
      grew = false;
      for (const [name, list] of deps) {
        if (!comps.has(name) && list.some((d) => comps.has(d))) {
          comps.add(name);
          grew = true;
        }
      }
    }
    for (const [name, list] of blockDeps) if (list.some((d) => comps.has(d))) blocks.add(name);
  }

  const runs = [];
  for (const fw of frameworks) {
    const { v6: comps, v5: comps5, blocks } = want[fw];
    const each = (flag, names) => [...names].sort().flatMap((n) => [flag, n]);
    if (comps.size) runs.push([fw, ...each("--component", comps)]);
    if (comps5.size) runs.push([fw, "--v5", ...each("--component", comps5)]);
    if (blocks.size) runs.push([fw, ...each("--block", blocks)]);
  }
  if (!runs.length) {
    console.log(`--changed: nothing to type-check in ${files.length} changed file(s) since ${base}.`);
    return 0;
  }
  let status = 0;
  for (const args of runs) {
    console.log(`\n--changed: typecheck-registry ${args.join(" ")}`);
    if (run(args) !== 0) status = 1;
  }
  return status;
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
function stage(from, to, transform) {
  const key = relative(RUN, to);
  if (sources.has(key)) {
    throw new Error(`${relative(ROOT, from)} and ${sources.get(key)} both install to ${key}`);
  }
  mkdirSync(dirname(to), { recursive: true });
  if (transform) writeFileSync(to, transform(readFileSync(from, "utf8")));
  else cpSync(from, to);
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
    componentRuns.push({ label: major === 5 ? `${fw} for Bootstrap 5` : fw, compiler: COMPILERS[fw], config: `tsconfig.${dir}.json`, prefixes: [dir + sep] });
  }
}

// Blocks share one tsconfig per framework and chunk: each block's files at their install paths
// under <fw>-blocks/<name>/, the shared ui and lib. Where a file without a target goes (blockDirs
// in packages/cli/src/project.js), how each framework's tsconfig reads the stage, and which `@/…`
// imports are the block's own (`local`, rewritten to relative paths) or shared (`keep`, left to `paths`).
const ANGULAR = CONFIGS.angular("angular");
const BLOCK_SETUP = {
  react: {
    parts: "components",
    include: ["ts", "tsx"],
    keep: ["@/components/ui/", "@/lib/"],
    local: ["@/", ""],
    compilerOptions: {
      jsx: "react-jsx",
      resolveJsonModule: true,
      paths: { "@/components/ui/*": ["./react/components/ui/*"], "@/lib/*": ["./react/lib/*"] },
    },
  },
  vue: {
    parts: "components",
    include: ["ts", "vue"],
    keep: ["@/components/ui/", "@/lib/"],
    local: ["@/", ""],
    compilerOptions: {
      jsx: "preserve",
      paths: { "@/components/ui/*": ["./vue/components/ui/*"], "@/lib/*": ["./vue/lib/*"] },
    },
  },
  angular: {
    parts: "app/components",
    include: ["ts"],
    keep: ["@/components/ui/"],
    // The CLI rewrites `@/components/…` to relative imports in an Angular project; so does this.
    local: ["@/components/", "app/components/"],
    compilerOptions: { ...ANGULAR.compilerOptions, paths: { "@/components/ui/*": ["./angular/*"] } },
    extra: { angularCompilerOptions: ANGULAR.angularCompilerOptions },
  },
};

/** Points a block file's own `@/…` imports at its block's stage folder, relative to the file. */
function localImports(fw, blockDir, file) {
  const { keep, local } = BLOCK_SETUP[fw];
  return (text) =>
    text.replace(/(["'])(@\/[^"'\s]+)\1/g, (match, quote, spec) => {
      if (keep.some((prefix) => spec.startsWith(prefix)) || !spec.startsWith(local[0])) return match;
      const rel = posix(relative(dirname(file), join(blockDir, local[1], spec.slice(local[0].length))));
      return `${quote}${rel.startsWith(".") ? rel : `./${rel}`}${quote}`;
    });
}

const parsedPerRun = Number.parseInt(process.env.TYPECHECK_BLOCKS_PER_RUN ?? "", 10);
const BLOCKS_PER_RUN = parsedPerRun > 0 ? parsedPerRun : 200;
// Next.js declares CSS modules in next-env.d.ts; declare them the same way here, once per framework.
const CSS_MODULES = 'declare module "*.module.css" {\n  const classes: { readonly [key: string]: string };\n  export default classes;\n}\n';

const blockRuns = [];
for (const fw of frameworks) {
  const setup = BLOCK_SETUP[fw];
  const root = `${fw}-blocks`;
  const staged = [];
  for (const { name, manifest } of blocks) {
    const own = manifest.files.filter((f) => f.framework === fw);
    if (!own.length) continue;
    const dir = join(RUN, root, name);
    for (const f of own) {
      const to = join(dir, f.target ?? join(setup.parts, f.path.split("/").at(-1)));
      const code = /\.(ts|tsx|vue)$/.test(to);
      stage(join(BLOCKS, name, f.path), to, code ? localImports(fw, dir, to) : undefined);
    }
    staged.push(name);
  }
  if (!staged.length) continue;
  if (fw === "react") writeFileSync(join(RUN, root, "css-modules.d.ts"), CSS_MODULES);
  for (let i = 0; i < staged.length; i += BLOCKS_PER_RUN) {
    const chunk = staged.slice(i, i + BLOCKS_PER_RUN);
    const config = `tsconfig.${root}-${i / BLOCKS_PER_RUN + 1}.json`;
    const include = chunk.flatMap((name) => setup.include.map((ext) => `${root}/${name}/**/*.${ext}`));
    if (fw === "react") include.push(`${root}/css-modules.d.ts`);
    writeFileSync(
      join(RUN, config),
      JSON.stringify({ extends: base, compilerOptions: setup.compilerOptions, include, ...setup.extra }, null, 2),
    );
    const label = chunk.length === 1 ? `${fw} block ${chunk[0]}` : `${fw} blocks ${chunk[0]} … ${chunk.at(-1)} (${chunk.length})`;
    blockRuns.push({ label, compiler: COMPILERS[fw], config, prefixes: chunk.map((name) => join(root, name) + sep) });
  }
}

// Compiler output names staged files; point it back at the registry sources instead.
const staged = [...sources.keys()].sort((a, b) => b.length - a.length);
const toSource = (text) => staged.reduce((out, key) => out.split(key).join(sources.get(key)), text);

const runs = onlyBlocks.length ? blockRuns : [...componentRuns, ...blockRuns];

// Compilers are single-threaded, so run one per CPU (TYPECHECK_JOBS overrides), but no more than
// memory allows: a run of 200 blocks peaks at about 1 GB, so count 1.5 GB for each.
const parsedJobs = Number.parseInt(process.env.TYPECHECK_JOBS ?? "", 10);
const JOBS = parsedJobs > 0 ? parsedJobs : Math.max(1, Math.min(availableParallelism(), Math.floor(totalmem() / 2 ** 30 / 1.5)));
// Colour only on a terminal: plain `file(line,col): error TS…` lines let CI annotate the sources.
// ngc colours its diagnostics regardless of --pretty, so strip them too.
const tty = Boolean(process.stdout.isTTY);

const children = new Set();
process.on("exit", () => children.forEach((child) => child.kill()));

/** Runs one compiler and resolves to its exit status and combined output. */
function compile({ compiler, config }) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [compiler(), "-p", config, "--pretty", String(tty)], { cwd: RUN });
    children.add(child);
    const out = [];
    const err = [];
    child.stdout.on("data", (chunk) => out.push(chunk));
    child.stderr.on("data", (chunk) => err.push(chunk));
    child.on("error", (error) => err.push(Buffer.from(`${error.message}\n`)));
    child.on("close", (status) => {
      children.delete(child);
      resolve({ status, raw: Buffer.concat([...out, ...err]).toString("utf8") });
    });
  });
}

let failed = false;
function report({ label, prefixes }, { status, raw }) {
  const count = [...sources.keys()].filter((key) => prefixes.some((p) => key.startsWith(p)) && !key.includes(`${sep}lib${sep}`)).length;
  console.log(`\n== ${label} (${count} files)`);
  const output = toSource(tty ? raw : stripVTControlCharacters(raw)).trim();
  if (output) console.log(output);
  if (status !== 0) failed = true;
  console.log(`${status === 0 ? "✓" : "✗"} ${label}`);
}

// Results print in the order of `runs`, whichever finishes first.
const results = runs.map(() => Promise.withResolvers());
let next = 0;
const worker = async () => {
  while (next < runs.length) {
    const i = next++;
    results[i].resolve(await compile(runs[i]));
  }
};
const workers = Array.from({ length: Math.min(JOBS, runs.length) }, worker);
for (const [i, run] of runs.entries()) report(run, await results[i].promise);
await Promise.all(workers);

process.exitCode = failed ? 1 : 0;
