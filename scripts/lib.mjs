// Shared helpers for the build scripts.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as sass from "sass";
import postcss from "postcss";
import autoprefixer from "autoprefixer";
import cssnano from "cssnano";

export const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const scssDir = join(root, "packages/css/scss");
export const dist = join(root, "dist");
export const pkg = JSON.parse(await (await import("node:fs/promises")).readFile(join(root, "package.json"), "utf8"));

export const banner = `/*! shadcn-bootstrap v${pkg.version} | MIT | shadcn/ui-style CSS for Bootstrap 6 */\n`;
export const bannerV5 = `/*! shadcn-bootstrap v${pkg.version} | MIT | shadcn/ui-style CSS for Bootstrap 5.3 */\n`;

/** Compile a Sass string with packages/css/scss on the load path. */
export function compileScss(source, { sourceMap = false } = {}) {
  return sass.compileString(source, {
    loadPaths: [scssDir],
    url: new URL(`file://${scssDir}/`),
    style: "expanded",
    sourceMap,
  });
}

/**
 * Unwrap every `@layer x { … }` and drop layer statements. Bootstrap 5 is unlayered, and unlayered
 * CSS beats every layer, so our rules have to be unlayered too. Sass then prints the result again,
 * which fixes the indentation of the unwrapped rules.
 */
export function unlayer(css) {
  const tree = typeof css === "string" ? postcss.parse(css) : css;
  tree.walkAtRules("layer", (rule) => {
    if (rule.nodes) rule.replaceWith(rule.nodes);
    else rule.remove();
  });
  return sass.compileString(tree.toString(), { syntax: "css" }).css;
}

/** Bridge variables without a reader in Bootstrap 5.3 or our CSS for it. */
export const V6_ONLY = /^--bs-(btn-input-(?!bg$)|control-|inverse-|[a-z]+-base$)/;

/**
 * The Bootstrap 5 bridge. It builds on the Bootstrap 6 one, whose .rounded-* rules only repair
 * Bootstrap 6's own radius utilities, so they are left out. So are the variables only Bootstrap 6's
 * components read (packages/css/test/v5-bridge.test.js checks that nothing here does).
 */
export function compileV5Bridge() {
  const tree = postcss.parse(compileScss('@use "v5/bridge";').css);
  tree.walkRules(/^\.rounded/, (rule) => rule.remove());
  tree.walkDecls(V6_ONLY, (decl) => decl.remove());
  return unlayer(tree);
}

/**
 * One component's CSS for Bootstrap 5, unlayered: scss/v5/components/_<name>.scss, or the
 * Bootstrap 6 partial when the manifest marks it `shared`.
 */
export function compileV5Component(name, { shared = false } = {}) {
  return unlayer(compileScss(`@use "${shared ? "" : "v5/"}components/${name}";`).css);
}

/**
 * The components with CSS in registry/_v5, as `{ name, shared }`, in the order of
 * entries/shadcn-bootstrap.scss: later partials override earlier ones.
 */
export function v5CssNames() {
  const order = [...readFileSync(join(scssDir, "entries/shadcn-bootstrap.scss"), "utf8").matchAll(/components\/([a-z-]+)"/g)].map((m) => m[1]);
  const registry = join(root, "registry/_v5");
  return readdirSync(registry)
    .map((name) => ({ name, manifest: join(registry, name, `${name}.json`) }))
    .filter(({ manifest }) => existsSync(manifest))
    .map(({ name, manifest }) => ({ name, css: JSON.parse(readFileSync(manifest, "utf8")).files.find((f) => f.type === "css") }))
    .filter(({ css }) => css)
    .map(({ name, css }) => ({ name, shared: css.shared === true }))
    .sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));
}

/**
 * Sass starts its output with @charset when the CSS has non-ASCII characters. The rule only counts
 * as the very first thing in a file, so move it above the banner (and the tokens, in the bundle).
 */
export function hoistCharset(css) {
  const charset = '@charset "UTF-8";';
  return css.includes(charset) ? `${charset}\n${css.replaceAll(`${charset}\n`, "").replaceAll(charset, "")}` : css;
}

/** Write file, creating folders. */
export async function write(file, contents) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, contents);
}

/** Autoprefix + write `name.css` (+ .map), then minify to `name.min.css` (+ .map). */
export async function emitCss(file, css) {
  const prefixed = await postcss([autoprefixer]).process(hoistCharset(css), { from: undefined, to: file, map: { inline: false, annotation: true } });
  await write(file, prefixed.css);
  await write(`${file}.map`, prefixed.map.toString());
  const minFile = file.replace(/\.css$/, ".min.css");
  const min = await postcss([cssnano({ preset: "default" })]).process(prefixed.css, {
    from: file,
    to: minFile,
    map: { inline: false, annotation: true, prev: prefixed.map.toString() },
  });
  await write(minFile, min.css);
  await write(`${minFile}.map`, min.map.toString());
  return prefixed.css;
}
