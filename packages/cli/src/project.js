// Works out what kind of project the CLI runs in and where files go there.
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { CliError, joinPath, readJson, readText, staysInside, writeText } from "./util.js";

export const FRAMEWORKS = {
  next: { label: "Next.js", source: "react" },
  react: { label: "React (Vite)", source: "react" },
  html: { label: "Plain HTML", source: "html" },
  // Django writes the same markup as plain HTML, and also gets the registry's templates.
  django: { label: "Django", source: "html", templates: true },
};

/** The manifest file types a framework's projects get besides CSS. */
export const fileTypes = (framework) => [FRAMEWORKS[framework].source, ...(FRAMEWORKS[framework].templates ? ["django"] : [])];

/** Frameworks earlier versions supported. Still detected, so their projects aren't taken for plain HTML. */
export const RETIRED = { vue: "Vue", nuxt: "Nuxt", angular: "Angular" };
const LAST_WITH_RETIRED = "0.0.9";

/** Stops at a framework this version has no components for, naming the last version that does. */
export function checkFramework(name) {
  if (!Object.hasOwn(RETIRED, name)) return;
  throw new CliError(
    `${RETIRED[name]} isn't supported anymore: shadcn-bootstrap ${LAST_WITH_RETIRED} is the last version with ${RETIRED[name]} components.\n` +
      `  Use it by name: npx shadcn-bootstrap@${LAST_WITH_RETIRED} <command>\n` +
      `  Nothing was changed.`,
  );
}

const has = (cwd, ...names) => names.some((n) => existsSync(join(cwd, n)));
const hasToolConfig = (cwd, base) => {
  try {
    return readdirSync(cwd).some((f) => f.startsWith(`${base}.config.`));
  } catch {
    return false;
  }
};

export function packageJson(cwd) {
  return readJson(join(cwd, "package.json"));
}

export function dependencies(cwd) {
  const pkg = packageJson(cwd) ?? {};
  return { ...pkg.dependencies, ...pkg.devDependencies, ...pkg.peerDependencies };
}

/** The major version of an npm package a project uses, from package.json or the installed copy. Null when neither says. */
function packageMajor(cwd, name) {
  const declared = dependencies(cwd)[name] ?? "";
  const version = /\d/.test(declared) ? declared : readJson(join(cwd, "node_modules", name, "package.json"))?.version;
  return Number(version?.match(/\d+/)?.[0]) || null;
}

/**
 * The setting that makes a project's production build keep light-dark(), when the build rewrites it
 * and the project doesn't set it yet. Vite 8 and Next.js 16 (Turbopack) minify CSS with Lightning
 * CSS, which by default turns light-dark() into a pair of variables read once, on the root: an
 * element with its own data-bs-theme then keeps the page's colors. Earlier versions leave it alone.
 */
export function lightDarkSetting(cwd, framework) {
  if (framework === "react") {
    const config = ["ts", "js", "mts", "mjs", "cts", "cjs"].map((ext) => `vite.config.${ext}`).find((f) => has(cwd, f));
    if (!dependencies(cwd).vite || (packageMajor(cwd, "vite") ?? 8) < 8) return null;
    if (config && /\bcss(?:Target|Minify)\b/.test(readText(join(cwd, config)))) return null;
    return { file: config ?? "vite.config.ts", tool: "Vite", setting: `build: { cssTarget: ["chrome123", "firefox120", "safari17.5"] }` };
  }
  if (framework === "next") {
    const pkg = packageJson(cwd) ?? {};
    const build = pkg.scripts?.build ?? "";
    const turbopack = /--turbo/.test(build) || ((packageMajor(cwd, "next") ?? 16) >= 16 && !/--webpack\b/.test(build));
    if (!turbopack) return null;
    if (pkg.browserslist || has(cwd, ".browserslistrc", "browserslist")) return null;
    return { file: "package.json", tool: "Next.js", setting: `"browserslist": ["chrome 123", "firefox 120", "safari 17.5"]` };
  }
  return null;
}

/** The Bootstrap major version a project was set up for (components.json's `bootstrap`). */
export const bootstrapMajor = (config) => (/^\D*5\b/.test(config?.bootstrap ?? "") ? 5 : 6);

/** Where a project that isn't set up yet uses Bootstrap 5: its package.json, or the page init links. */
export function findBootstrap5(cwd, framework) {
  const declared = dependencies(cwd).bootstrap;
  if (declared) {
    // "latest" and workspace: say nothing, so ask the installed package.
    const version = /\d/.test(declared) ? declared : readJson(join(cwd, "node_modules/bootstrap/package.json"))?.version;
    if (/^\D*5\b/.test(version ?? "")) return `package.json has bootstrap ${declared}`;
  }
  const page = { html: HTML_PAGE, django: DJANGO_BASE }[framework];
  if (!page) return null;
  const link = bootstrapTags(readText(join(cwd, page)) ?? "").find((t) => /^5\b/.test(t.version ?? ""));
  return link ? `${page} links Bootstrap ${link.version}` : null;
}

/** The page init links the styles from in a plain HTML project. */
export const HTML_PAGE = "index.html";
/** A Django project's usual base template. Read to find Bootstrap 5, never edited. */
const DJANGO_BASE = "templates/base.html";
/** Whether the folder is a Django project's. A JavaScript framework in it is detected first. */
export const isDjango = (cwd) => existsSync(join(cwd, "manage.py"));

/** An HTML page with its comments blanked out: what is in one loads nothing. Every index stays the same. */
export const blankComments = (html) => html.replace(/<!--[\s\S]*?-->/g, (comment) => " ".repeat(comment.length));

/**
 * The stylesheet and script tags that load Bootstrap in an HTML page:
 * `{ tag, index, type: "css" | "js", rtl, version }`. `version` is null for a local copy and a URL without one.
 */
export function bootstrapTags(html) {
  const found = [];
  for (const m of blankComments(html).matchAll(/<link\b[^>]*\brel\s*=\s*["']?[^"'>]*\bstylesheet\b[^>]*>|<script\b[^>]*>\s*<\/script>/gi)) {
    const url = m[0].match(/\b(?:href|src)\s*=\s*["']([^"']+)["']/i)?.[1] ?? "";
    const file = url.match(/(?:^|\/)bootstrap((?:\.(?:rtl|bundle|esm))?)(?:\.min)?\.(css|js)(?:[?#]|$)/);
    if (!file) continue;
    const version = url.match(/(?:^|\/)bootstrap[@/]v?(\d[^/]*)\//)?.[1] ?? null;
    found.push({ tag: m[0], index: m.index, type: file[2], rtl: file[1] === ".rtl", version });
  }
  return found;
}

/** Whether the project is written in TypeScript. */
export const usesTypeScript = (cwd) => has(cwd, "tsconfig.json") || Boolean(dependencies(cwd).typescript);

export function detectFramework(cwd) {
  const deps = dependencies(cwd);
  if (hasToolConfig(cwd, "next") || deps.next) return "next";
  if (hasToolConfig(cwd, "nuxt") || deps.nuxt) return "nuxt";
  if (has(cwd, "angular.json") || deps["@angular/core"]) return "angular";
  if (deps.react) return "react";
  if (deps.vue) return "vue";
  if (isDjango(cwd)) return "django";
  return "html";
}

/**
 * The folder `@/` points at, read from tsconfig/jsconfig `paths`, and whether that alias
 * exists. Without it, the CLI rewrites `@/` imports in the files it copies to relative paths.
 * An alias for a folder outside the project doesn't count: the CLI writes under this folder.
 */
export function aliasRoot(cwd, framework) {
  for (const file of ["tsconfig.json", "tsconfig.app.json", "jsconfig.json"]) {
    const target = readJson(join(cwd, file))?.compilerOptions?.paths?.["@/*"]?.[0];
    if (target && staysInside(target)) return { base: target.replace(/^\.\/?/, "").replace(/\/?\*$/, ""), alias: true };
  }
  if (framework === "next") return { base: has(cwd, "src/app", "src/pages") ? "src" : "", alias: false };
  return { base: "src", alias: false };
}

/** Default paths for components.json, relative to the project root. */
export function defaultPaths(cwd, framework) {
  const { base } = aliasRoot(cwd, framework);
  switch (framework) {
    case "html":
      return { styles: "css" };
    case "django":
      return { styles: "static/css", templates: "templates" };
    default:
      return { styles: joinPath(base, "styles"), components: joinPath(base, "components/ui"), utils: joinPath(base, "lib/utils") };
  }
}

/**
 * Where a block's files go, worked out from the components folder: `root` is what a file's
 * target is relative to, `parts` the folder for files without a target. components/ui gives root
 * "" and parts components (src/ in Vite), so app/login/page.tsx lands beside components/.
 */
export function blockDirs(config) {
  const ui = config.paths.components ?? "components/ui";
  return { root: ui.replace(/\/?components\/ui$/, ""), parts: ui.replace(/\/ui$/, "") };
}

/** The folder of a Django project's templates. Components go to ui/ in it. */
export const templatesDir = (config) => config.paths.templates ?? "templates";

export const CONFIG = "components.json";
/** Where the settings go when components.json is shadcn/ui's: its CLI rejects keys it doesn't know. */
export const OWN_CONFIG = "shadcn-bootstrap.json";

/** Whether components.json exists and is shadcn/ui's (no "framework"), not ours. */
export function isShadcnConfig(cwd) {
  const text = readText(join(cwd, CONFIG));
  if (text == null) return false;
  try {
    return !JSON.parse(text).framework;
  } catch {
    return false;
  }
}

/**
 * The file that holds shadcn-bootstrap's settings: shadcn-bootstrap.json when there is one, or
 * when components.json belongs to shadcn/ui; otherwise components.json.
 */
export function configFile(cwd) {
  if (existsSync(join(cwd, OWN_CONFIG)) || isShadcnConfig(cwd)) return OWN_CONFIG;
  return CONFIG;
}

export const hasConfig = (cwd) => existsSync(join(cwd, configFile(cwd)));

export function readConfig(cwd) {
  const file = configFile(cwd);
  const text = readText(join(cwd, file));
  if (text == null) {
    throw new CliError(
      isShadcnConfig(cwd)
        ? `${CONFIG} here is shadcn/ui's, and there's no ${OWN_CONFIG} yet. Run "npx shadcn-bootstrap init": it writes ${OWN_CONFIG} and leaves ${CONFIG} alone.`
        : `No ${CONFIG} here. Run "npx shadcn-bootstrap init" first.`,
    );
  }
  let config;
  try {
    config = JSON.parse(text);
  } catch (err) {
    throw new CliError(`${file} is not valid JSON: ${err.message}`);
  }
  if (!config.framework) throw new CliError(`${file} has no "framework". Run "npx shadcn-bootstrap init" to set it up.`);
  checkFramework(config.framework);
  if (!FRAMEWORKS[config.framework]) throw new CliError(`${file} has an unknown framework "${config.framework}".`);
  config.paths ??= defaultPaths(cwd, config.framework);
  // A cloned project brings its own settings, and the CLI writes to the folders they name.
  for (const [key, path] of Object.entries(config.paths)) {
    if (path != null && !staysInside(path)) {
      throw new CliError(`${file} has a path outside the project: paths.${key} is ${JSON.stringify(path)}.\n  Use a folder in the project, relative to ${file}. Nothing was changed.`);
    }
  }
  config.installed ??= {};
  // An entry with no files is a block whose files another one took over: not installed.
  for (const [name, entry] of Object.entries(config.installed)) {
    if (entry?.files && !Object.keys(entry.files).length) delete config.installed[name];
  }
  return config;
}

/** Writes the settings file. Returns false when it already holds the same JSON. */
export function writeConfig(cwd, config, file = configFile(cwd)) {
  const next = JSON.stringify(config, null, 2) + "\n";
  if (readText(join(cwd, file)) === next) return false;
  writeText(join(cwd, file), next);
  return true;
}

export function packageManager(cwd) {
  const ua = process.env.npm_config_user_agent ?? "";
  if (has(cwd, "pnpm-lock.yaml")) return "pnpm";
  if (has(cwd, "yarn.lock")) return "yarn";
  if (has(cwd, "bun.lockb", "bun.lock")) return "bun";
  if (has(cwd, "package-lock.json")) return "npm";
  for (const pm of ["pnpm", "yarn", "bun"]) if (ua.startsWith(pm)) return pm;
  return "npm";
}

/** The command that adds packages: `exact` pins them (Bootstrap), `dev` makes them devDependencies. */
export function installCommand(pm, packages, { exact = false, dev = false } = {}) {
  const save = pm === "yarn" || pm === "bun" ? "--" : "--save-";
  const flag = [...(exact ? [`${save}exact`] : []), ...(dev ? [`${save}dev`] : [])];
  return pm === "npm" ? ["npm", ["install", ...flag, ...packages]] : [pm, ["add", ...flag, ...packages]];
}
