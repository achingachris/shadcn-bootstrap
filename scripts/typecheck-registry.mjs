// Type-checks the registry's component sources in the layout the CLI copies them into:
//   React   registry/*/react/*       -> components/ui/            (tsc, React 19)
//   Vue     registry/<name>/vue/*    -> components/ui/<name>/     (vue-tsc, Vue 3)
//   Angular registry/*/angular/*.ts  -> one flat folder           (ngc, Angular 20, strictTemplates)
// with registry/_lib/utils.ts at lib/utils.ts and `@/*` mapped to the project root.
// React blocks (registry/blocks/<name>/react/*) are checked one block at a time, each staged at
// its install targets (app/…/page.tsx, components/*) with `@/components/ui/*` and `@/lib/*` pointing
// at the shared React stage, since two blocks may both ship components/login-form.tsx.
//
// Usage: node scripts/typecheck-registry.mjs [react] [vue] [angular]   (default: all three)
// The compilers come from the `typecheck` workspace (typecheck/package.json).
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { stripVTControlCharacters } from "node:util";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const REGISTRY = join(ROOT, "registry");
const WORKSPACE = join(ROOT, "typecheck");
const FRAMEWORKS = ["react", "vue", "angular"];

const wanted = process.argv.slice(2);
for (const fw of wanted) {
  if (!FRAMEWORKS.includes(fw)) {
    console.error(`Unknown framework "${fw}". Expected any of: ${FRAMEWORKS.join(", ")}.`);
    process.exit(2);
  }
}
const frameworks = wanted.length ? wanted : FRAMEWORKS;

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
const files = (dir) => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).filter((e) => e.isFile()) : []);

const components = readdirSync(REGISTRY, { withFileTypes: true })
  .filter((e) => e.isDirectory() && !e.name.startsWith("_") && e.name !== "blocks")
  .map((e) => e.name)
  .sort();

const BLOCKS = join(REGISTRY, "blocks");
const blocks = existsSync(BLOCKS)
  ? readdirSync(BLOCKS, { withFileTypes: true })
      .filter((e) => e.isDirectory() && existsSync(join(BLOCKS, e.name, `${e.name}.json`)))
      .map((e) => ({ name: e.name, manifest: JSON.parse(readFileSync(join(BLOCKS, e.name, `${e.name}.json`), "utf8")) }))
      .filter((b) => b.manifest.files.some((f) => f.framework === "react"))
      .sort((a, b) => a.name.localeCompare(b.name))
  : [];

const base = relative(RUN, join(WORKSPACE, "tsconfig.base.json")).split(sep).join("/");
const CONFIGS = {
  react: {
    extends: base,
    compilerOptions: { jsx: "react-jsx", paths: { "@/*": ["./react/*"] } },
    include: ["react/**/*.ts", "react/**/*.tsx"],
  },
  vue: {
    extends: base,
    compilerOptions: { jsx: "preserve", paths: { "@/*": ["./vue/*"] } },
    include: ["vue/**/*.ts", "vue/**/*.vue"],
  },
  angular: {
    extends: base,
    compilerOptions: { experimentalDecorators: true, useDefineForClassFields: false },
    include: ["angular/*.ts"],
    angularCompilerOptions: {
      strictTemplates: true,
      strictInjectionParameters: true,
      strictInputAccessModifiers: true,
    },
  },
};

for (const fw of frameworks) {
  if (fw !== "angular") stage(join(REGISTRY, "_lib", "utils.ts"), join(RUN, fw, "lib", "utils.ts"));
  for (const name of components) {
    const dir = join(REGISTRY, name, fw);
    for (const file of files(dir)) {
      if (fw === "react") stage(join(dir, file.name), join(RUN, "react", "components", "ui", file.name));
      if (fw === "vue") stage(join(dir, file.name), join(RUN, "vue", "components", "ui", name, file.name));
      if (fw === "angular" && file.name.endsWith(".ts")) stage(join(dir, file.name), join(RUN, "angular", file.name));
    }
  }
  writeFileSync(join(RUN, `tsconfig.${fw}.json`), JSON.stringify(CONFIGS[fw], null, 2));
}

// One tsconfig per React block: its own files at their install paths, the shared ui and lib.
const blockRuns = [];
if (frameworks.includes("react")) {
  for (const { name, manifest } of blocks) {
    const dir = join("react-blocks", name);
    for (const f of manifest.files.filter((f) => f.framework === "react")) {
      const to = f.target ?? join("components", f.path.split("/").at(-1));
      stage(join(BLOCKS, name, f.path), join(RUN, dir, to));
    }
    // Next.js declares CSS modules in next-env.d.ts; declare them the same way here.
    writeFileSync(
      join(RUN, dir, "css-modules.d.ts"),
      'declare module "*.module.css" {\n  const classes: { readonly [key: string]: string };\n  export default classes;\n}\n',
    );
    const config = `tsconfig.block-${name}.json`;
    writeFileSync(
      join(RUN, config),
      JSON.stringify(
        {
          extends: base,
          compilerOptions: {
            jsx: "react-jsx",
            resolveJsonModule: true,
            paths: {
              "@/components/ui/*": ["./react/components/ui/*"],
              "@/lib/*": ["./react/lib/*"],
              "@/*": [`./${dir.split(sep).join("/")}/*`],
            },
          },
          include: [`${dir.split(sep).join("/")}/**/*.ts`, `${dir.split(sep).join("/")}/**/*.tsx`],
        },
        null,
        2,
      ),
    );
    blockRuns.push({ label: `react block ${name}`, compiler: COMPILERS.react, config, prefix: dir + sep });
  }
}

// Compiler output names staged files; point it back at the registry sources instead.
const staged = [...sources.keys()].sort((a, b) => b.length - a.length);
const toSource = (text) => staged.reduce((out, key) => out.split(key).join(sources.get(key)), text);

const runs = [
  ...frameworks.map((fw) => ({ label: fw, compiler: COMPILERS[fw], config: `tsconfig.${fw}.json`, prefix: fw + sep })),
  ...blockRuns,
];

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
