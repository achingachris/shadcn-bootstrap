// Serves the pages under test from this checkout's dist/ (and, for the visual suite, another one's):
//
//   /head/6/select/select        a component's example file on Bootstrap 6 (5/… for 5.3)
//   /head/blocks/login-01        a block's HTML page, its CDN links pointed at local files
//   /react/6/?c=select&e=Form    the example rendered by the React components (react-app.mjs)
//
// Query: example=<title> (that section alone), theme=light|dark, dir=rtl, freeze (fixed clock and
// random numbers, no motion), axe (axe-core and the overlay helpers).
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { dirname, extname, join, normalize } from "node:path";
import { ERRORS } from "./page-errors.mjs";
import { PACKAGE, readBlock, readExample, ROOT, splitExamples } from "./pages.mjs";
import { buildReactApp, htmlHelpers } from "./react-app.mjs";

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".json": "application/json" };
const require = createRequire(import.meta.url);
const AXE = join(dirname(require.resolve("axe-core")), "axe.min.js");

const FONTS = Object.fromEntries(["geist", "geist-mono"].map((name) => [name, join(dirname(require.resolve(`@fontsource-variable/${name}/package.json`)), `files/${name}-latin-wght-normal.woff2`)]));

// The default theme's fonts, which pages get from Google Fonts: text has the same size on every machine.
const FONT_FACES = `<style>${[["Geist", "geist"], ["Geist Mono", "geist-mono"]].map(([family, name]) => `@font-face { font-family: "${family}"; font-weight: 100 900; font-display: block; src: url("/fonts/${name}.woff2") format("woff2") }`).join(" ")}</style>`;

// Runs before anything else on the page. The time is a Tuesday, so calendars show a full week around it.
const FREEZE = `<script>(() => {
  const now = Date.UTC(2026, 0, 13, 12), RealDate = Date;
  window.Date = class extends RealDate { constructor(...args) { args.length ? super(...args) : super(now); } static now() { return now; } };
  let seed = 1;
  Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  crypto.randomUUID = () => "00000000-0000-4000-8000-" + String(Math.floor(Math.random() * 1e12)).padStart(12, "0");
})()</script>`;
// Scrollbars fade in and out, and scroll anchoring moves the page, on a schedule of their own.
const STILL = `<style>* { scrollbar-width: none !important; overflow-anchor: none !important } *, *::before, *::after { transition: none !important; animation: none !important; caret-color: transparent !important; scroll-behavior: auto !important }</style>`;
const SCAN = `<script src="/axe.min.js"></script><script src="/client.js"></script>`;

/** Points a page's external files at local ones, so tests need no network and always use this build. */
const localize = (html, origin) =>
  html
    .replace(/<link\b[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>\s*/g, "")
    .replaceAll("https://cdn.jsdelivr.net/npm/", `${origin}/npm/`)
    .replaceAll("https://shadcn-bootstrap.pages.dev/placeholder.svg", "/placeholder.svg")
    .replace(/(<img\b[^>]*?\bsrc=")https?:\/\/[^"]*/g, "$1/placeholder.svg")
    // The files are the installed versions, whatever version the page names.
    .replace(/ integrity="[^"]*"| crossorigin(?:="[^"]*")?/g, "");

const escapeHtml = (text) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** @param roots Checkouts to serve, by name: `{ head: "/path", base: "/path" }`. */
export async function startServer(roots = { head: ROOT }) {
  const helpers = { 5: await htmlHelpers(5), 6: await htmlHelpers(6) };
  const react = new Map(); // major -> promise of the built app's folder
  const reactApp = (major) => {
    if (!react.has(major)) react.set(major, buildReactApp(major));
    return react.get(major);
  };

  const componentPage = (root, origin, major, name, file, query) => {
    const source = readExample(root, major, name, file);
    const only = query.get("example");
    const sections = splitExamples(source).filter(({ title }) => !only || title === only);
    if (only && !sections.length) throw new Error(`${name} for Bootstrap ${major} has no "${only}" example`);
    // Room between the examples, as on a real page: an open menu's edge would otherwise count as
    // crowding the controls of the next one.
    const html = sections.length ? sections.map((s) => s.html).join('\n<div style="height: 2rem"></div>\n') : source;
    const css = major === 5 && query.get("dir") === "rtl" ? "bootstrap.rtl.min.css" : "bootstrap.min.css";
    // Bootstrap 5 leaves starting tooltips and popovers to the page.
    const script =
      major === 5
        ? `<script src="${origin}/npm/bootstrap@5/dist/js/bootstrap.bundle.min.js"></script>
<script>for (const name of ["Tooltip", "Popover"]) document.querySelectorAll('[data-bs-toggle="' + name.toLowerCase() + '"]').forEach((el) => new bootstrap[name](el));</script>`
        : `<script type="module" src="${origin}/npm/bootstrap@6/dist/js/bootstrap.bundle.min.js"></script>`;
    // After the markup: with them in <head>, Firefox matches the :has() rules again for each piece it
    // parses, which takes 10 to 20 times as long on the chart galleries (dozens of charts on one page).
    const styles = `<link rel="stylesheet" href="${origin}/npm/bootstrap@${major}/dist/css/${css}">
<link rel="stylesheet" href="${origin}/npm/shadcn-bootstrap/dist/css/${major === 5 ? "v5/" : ""}shadcn-bootstrap.min.css">`;
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${name}</title></head>
<body><main class="p-4">${localize(html, origin)}</main>${styles}${script}${helpers[major]}</body></html>`;
  };

  /** The page as the query asks for it. */
  const finish = (html, query) => {
    const attrs = [
      query.has("theme") && ["data-bs-theme", query.get("theme")],
      query.has("dir") && ["dir", query.get("dir")],
    ].filter(Boolean);
    for (const [name, value] of attrs) {
      html = html.replace(/<html\b([^>]*)>/, (_, rest) => `<html${rest.replace(new RegExp(` ${name}="[^"]*"`), "")} ${name}="${escapeHtml(value)}">`);
    }
    const head = ERRORS + FONT_FACES + (query.has("freeze") ? FREEZE + STILL : "");
    return html.replace(/<head>/, () => `<head>${head}`).replace("</head>", () => `${query.has("axe") ? SCAN : ""}</head>`);
  };

  async function respond(request, response) {
    const url = new URL(request.url, "http://localhost");
    const path = decodeURIComponent(url.pathname);
    const send = (html) => response.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }).end(html);
    const file = (from) => {
      if (!existsSync(from) || !statSync(from).isFile()) throw new Error(`${path} not found`);
      response.writeHead(200, { "content-type": TYPES[extname(from)] ?? "application/octet-stream", "cache-control": "max-age=3600" });
      createReadStream(from).pipe(response);
    };

    if (path === "/axe.min.js") return file(AXE);
    if (path === "/client.js") return file(join(PACKAGE, "src/client.js"));
    const font = path.match(/^\/fonts\/([\w-]+)\.woff2$/);
    if (font && FONTS[font[1]]) return file(FONTS[font[1]]);
    if (path === "/placeholder.svg") return file(join(ROOT, "docs/public/placeholder.svg"));
    if (path === "/favicon.ico") return response.writeHead(204).end();
    if (path === "/blank") return send("<!doctype html><title>blank</title>");

    const app = path.match(/^\/react\/([56])\/(.*)$/);
    if (app) {
      const dir = await reactApp(Number(app[1]));
      return file(join(dir, app[2] || "index.html"));
    }

    const [, name, rest = ""] = path.match(/^\/([\w-]+)\/(.*)$/) ?? [];
    const root = roots[name];
    if (!root) throw new Error(`${path} not found`);
    const origin = `/${name}`;
    let m;
    if ((m = rest.match(/^npm\/bootstrap@(\d)[^/]*\/(.*)$/))) return file(join(root, "node_modules", m[1] === "5" ? "bootstrap5" : "bootstrap", normalize(m[2])));
    if ((m = rest.match(/^npm\/shadcn-bootstrap(?:@[^/]+)?\/(.*)$/))) return file(join(root, normalize(m[1])));
    if ((m = rest.match(/^blocks\/([\w-]+)$/))) return send(finish(localize(readBlock(root, m[1]), origin), url.searchParams));
    if ((m = rest.match(/^([56])\/([\w-]+)\/([\w-]+)$/))) return send(finish(componentPage(root, origin, Number(m[1]), m[2], m[3], url.searchParams), url.searchParams));
    throw new Error(`${path} not found`);
  }

  const server = createServer((request, response) => {
    // The body is a page the browser can open, so a test that lands on it fails on its missing content and shows this text.
    respond(request, response).catch((error) => {
      if (!response.headersSent) response.writeHead(500, { "content-type": "text/plain" });
      response.end(`TEST SERVER: ${error.stack ?? error}`);
    });
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  return {
    url: `http://127.0.0.1:${server.address().port}`,
    close: () => {
      server.closeAllConnections();
      return new Promise((resolve) => server.close(resolve));
    },
  };
}
