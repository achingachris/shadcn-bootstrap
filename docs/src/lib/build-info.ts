// Build-time helpers (run in Node while Astro renders pages).
import { installCodeBlockCopyHelper } from "./code-block-copy-helper";
import { installContextMenuHelper } from "./context-menu-helper";
import * as sass from "sass";
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { renderTheme, DEFAULT_THEME } from "../../../packages/css/themes/themes.mjs";

function findRoot(): string {
  let dir = process.cwd();
  while (!existsSync(join(dir, "packages/css/scss"))) {
    const parent = dirname(dir);
    if (parent === dir) throw new Error("Could not find the shadcn-bootstrap repo root");
    dir = parent;
  }
  return dir;
}

export const ROOT = findRoot();
const scssDir = join(ROOT, "packages/css/scss");

const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));

/**
 * The published version. release-please bumps package.json on each release, so every
 * npm and CDN reference in the docs follows it without hand edits.
 */
export const VERSION: string = pkg.version;
/** The release the CLI ships in. */
export const CLI_VERSION = "0.0.8";
/** The release Bootstrap 5.3 support ships in. */
export const V5_VERSION = "0.0.9";

const versionParts = (v: string) => v.split("-")[0].split(".").map(Number);
function atLeast(version: string, min: string): boolean {
  const a = versionParts(version);
  const b = versionParts(min);
  for (let i = 0; i < 3; i++) if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) > (b[i] ?? 0);
  return true;
}

/**
 * Whether the published package has the CLI. Until it does, `<Terminal planned>` shows a
 * "planned" badge; from CLI_VERSION on, the badge goes away with no edits.
 */
export const CLI_RELEASED = atLeast(VERSION, CLI_VERSION);
/** Whether the published package supports Bootstrap 5.3. */
export const V5_RELEASED = atLeast(VERSION, V5_VERSION);
/** The package version to install for Bootstrap 5.3: the published one, once it has the support. */
export const V5_PACKAGE = V5_RELEASED ? VERSION : V5_VERSION;

function sri(file: string) {
  return `sha384-${createHash("sha384").update(readFileSync(file)).digest("base64")}`;
}

// jsDelivr serves npm files byte-for-byte, so hashing the installed copy gives the CDN's SRI.
function bootstrapBuild(folder: string) {
  const dir = join(ROOT, "node_modules", folder);
  const version: string = JSON.parse(readFileSync(join(dir, "package.json"), "utf8")).version;
  const file = (path: string) => ({ url: `https://cdn.jsdelivr.net/npm/bootstrap@${version}/${path}`, integrity: sri(join(dir, path)) });
  const css = file("dist/css/bootstrap.min.css");
  const js = file("dist/js/bootstrap.bundle.min.js");
  return {
    version,
    css: { href: css.url, integrity: css.integrity },
    js: { src: js.url, integrity: js.integrity },
  };
}

export const bootstrap = bootstrapBuild("bootstrap");
export const bootstrap5 = bootstrapBuild("bootstrap5");

/** Bootstrap 6's own docs. Pages link to them for the full class lists. */
export const BOOTSTRAP_DOCS = "https://getbootstrap.com/docs/6.0";

export const shadcnBootstrapCdn = (file = "dist/css/shadcn-bootstrap.min.css", version = VERSION) =>
  `https://cdn.jsdelivr.net/npm/shadcn-bootstrap@${version}/${file}`;

const cache = new Map<string, string>();
function compile(source: string): string {
  if (!import.meta.env.DEV && cache.has(source)) return cache.get(source)!;
  const css = sass.compileString(source, { loadPaths: [scssDir], url: new URL(`file://${scssDir}/`) }).css;
  cache.set(source, css);
  return css;
}

export const tokensCss = () => renderTheme(DEFAULT_THEME, { header: false });
export const bridgeCss = () => compile('@use "entries/bridge";');
/** tokens + bridge + every component: what dist/css/shadcn-bootstrap.css contains. */
export const bundleCss = () => `${tokensCss()}\n${compile('@use "entries/shadcn-bootstrap";')}`;
/** One component's CSS exactly as the registry ships it (minus the banner). */
export const componentCss = (name: string) => compile(`@use "layers";\n@use "components/${name}";`).trim();
export const componentScssExists = (name: string) => existsSync(join(scssDir, "components", `_${name}.scss`));

const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400..600&display=swap">';

export interface FrameOptions {
  /** Markup for <body>, or a full HTML document when `document` is true. */
  html: string;
  /** Extra CSS applied after everything else (the snippet being demonstrated). */
  css?: string;
  /** Which shadcn-bootstrap CSS the frame loads before `css`. */
  base?: "bundle" | "bridge" | "none";
  /** CSS loaded after `base` and before `css` (a component's dependencies). Not shown, only applied. */
  depsCss?: string;
  /** `html` is a full document; its shadcn-bootstrap CDN <link> is swapped for the docs' own build, so previews match the source. */
  document?: boolean;
  theme?: "light" | "dark";
  /** Load Bootstrap 6's JavaScript (ESM) in the frame. */
  js?: boolean;
}

/** Builds an iframe srcdoc: Bootstrap 6 from the CDN + local shadcn-bootstrap CSS + the snippet. */
export function frameDoc({ html, css = "", base = "bundle", depsCss = "", document = false, theme, js = false }: FrameOptions): string {
  const bsJs = js
    ? `<script type="module" src="${bootstrap.js.src}" integrity="${bootstrap.js.integrity}" crossorigin="anonymous"></script>` +
      `<script>(${installContextMenuHelper.toString()})(document)</script>` +
      `<script>(${installCodeBlockCopyHelper.toString()})(document)</script>`
    : "";
  const baseCss = base === "bundle" ? bundleCss() : base === "bridge" ? `${tokensCss()}\n${bridgeCss()}` : "";
  const local = [baseCss, depsCss].filter(Boolean).join("\n");
  const frameCss = `<style>html,body{background:transparent}body{margin:0;padding:2.5rem 1.5rem;display:flex;align-items:center;justify-content:center;min-height:100vh;box-sizing:border-box}body>*{max-width:100%}</style>`;
  // Follow the docs page's color mode (frames are same-origin srcdoc documents).
  const mode = `<script>try{const m=parent.document.documentElement.getAttribute("data-bs-theme");if(m)document.documentElement.setAttribute("data-bs-theme",m)}catch(e){}</script>`;
  const resize = `<script>new ResizeObserver(()=>parent.postMessage({sbFrame:true,height:document.documentElement.scrollHeight},"*")).observe(document.documentElement)</script>`;
  if (document) {
    const swapped = html.replace(
      /<link[^>]+shadcn-bootstrap[^>]*>/,
      `<style>/* shadcn-bootstrap, built from this checkout in place of the CDN link */\n${bundleCss()}</style>`,
    );
    return swapped.replace("</head>", `${mode}${FONTS}${frameCss}${css ? `<style>${css}</style>` : ""}</head>`).replace("</body>", `${resize}</body>`);
  }
  return `<!doctype html><html lang="en"${theme ? ` data-bs-theme="${theme}"` : ""}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${mode}${FONTS}<link rel="stylesheet" href="${bootstrap.css.href}" integrity="${bootstrap.css.integrity}" crossorigin="anonymous">${local ? `<style>${local}</style>` : ""}${css ? `<style>${css}</style>` : ""}${frameCss}</head><body>${html}${bsJs}${resize}</body></html>`;
}
