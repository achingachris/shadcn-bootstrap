// Connects the copied CSS (and Bootstrap's JavaScript) to the app's entry file. Every edit is
// idempotent: a line that is already there is left alone, so init can run again safely.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { HTML_PAGE, aliasRoot, blankComments, bootstrapTags } from "./project.js";
import { info, joinPath, ok, readText, relImport, warn, writeText } from "./util.js";

const BOOTSTRAP_CSS = "bootstrap/dist/css/bootstrap.min.css";

const first = (cwd, candidates) => candidates.find((f) => existsSync(join(cwd, f)));

/** The CSS files init copies, in load order after Bootstrap's. */
export const styleFiles = (styles) => [`${styles}/tokens.css`, `${styles}/bridge.css`, `${styles}/components/index.css`];

/**
 * Inserts import lines into a JS/TS module: before the first stylesheet import that isn't
 * ours (so the app's own CSS still wins), else after the last import, else after directives.
 */
export function insertImports(source, lines) {
  const spec = (l) => l.match(/["']([^"']+)["']/)[1];
  const missing = lines.filter((l) => !source.includes(`"${spec(l)}"`) && !source.includes(`'${spec(l)}'`));
  if (!missing.length) return source;
  const imports = [...source.matchAll(/^import\b[\s\S]*?["'][^"'\n]+["'];?[ \t]*$/gm)];
  // Follow the file's own style: quotes and semicolons.
  const sample = imports[0]?.[0];
  if (sample) {
    const single = /'[^'\n]+'\s*;?\s*$/.test(sample);
    const semi = /;\s*$/.test(sample);
    missing.forEach((l, i) => {
      let out = single ? l.replace(/"([^"]*)"/g, "'$1'") : l;
      if (!semi) out = out.replace(/;$/, "");
      missing[i] = out;
    });
  }
  const firstCss = imports.find((m) => /\.(css|scss|sass|less)["']/.test(m[0]) && !lines.some((l) => m[0].includes(spec(l))));
  const block = missing.join("\n");
  if (firstCss) return `${source.slice(0, firstCss.index)}${block}\n${source.slice(firstCss.index)}`;
  const last = imports.at(-1);
  if (last) {
    const at = last.index + last[0].length;
    return `${source.slice(0, at)}\n${block}${source.slice(at)}`;
  }
  const directives = source.match(/^(?:\s*["']use [a-z]+["'];?[ \t]*\n)*/)[0];
  return `${directives}${directives ? "\n" : ""}${block}\n${source.slice(directives.length)}`;
}

function cssImportLines(cwd, framework, entry, styles) {
  const { base, alias } = aliasRoot(cwd, framework);
  const spec = (file) => {
    if (alias && (base === "" || file.startsWith(`${base}/`))) return `@/${base ? file.slice(base.length + 1) : file}`;
    return relImport(entry, file);
  };
  return [`import "${BOOTSTRAP_CSS}";`, ...styleFiles(styles).map((f) => `import "${spec(f)}";`)];
}

function editFile(cwd, path, transform) {
  const before = readText(join(cwd, path));
  const after = transform(before);
  if (after === before) return false;
  writeText(join(cwd, path), after);
  ok(`Updated ${path}`);
  return true;
}

/**
 * Inserts `child` just before `</tag>`. When the closing tag sits on its own line, the child
 * is indented one level deeper. When the tag shares a line with its content (`<body>{children}</body>`),
 * the element is expanded onto separate lines first.
 */
export function insertBeforeClosingTag(src, tag, child) {
  const close = `</${tag}>`;
  const at = src.lastIndexOf(close);
  if (at < 0) return src;
  const lineStart = src.lastIndexOf("\n", at) + 1;
  const prefix = src.slice(lineStart, at);
  if (/^\s*$/.test(prefix)) return `${src.slice(0, at)}  ${child}\n${prefix}${src.slice(at)}`;

  const openRe = new RegExp(`<${tag}(?:\\s[^>]*)?>`, "g");
  let openAt = -1;
  let openLen = 0;
  for (const match of src.slice(0, at).matchAll(openRe)) {
    openAt = match.index;
    openLen = match[0].length;
  }
  const indent = (openAt >= 0 ? src.slice(src.lastIndexOf("\n", openAt) + 1, openAt) : prefix).match(/^\s*/)[0];
  if (openAt < 0) return `${src.slice(0, at)}\n${indent}  ${child}\n${indent}${src.slice(at)}`;
  const inner = src.slice(openAt + openLen, at).trim();
  const body = inner ? `${indent}  ${inner}\n${indent}  ${child}\n${indent}` : `${indent}  ${child}\n${indent}`;
  return `${src.slice(0, openAt + openLen)}\n${body}${src.slice(at)}`;
}

function printManual(where, lines) {
  warn(`Add these to ${where}:`);
  for (const l of lines) info(`    ${l}`);
}

const loadNote = (major) => `Bootstrap ${major}'s JavaScript reads \`document\``;

/** Corrects the note in a file an earlier init wrote, after a switch to the other Bootstrap. */
const renameNote = (source, major) => source.replace(/Bootstrap \d's JavaScript reads `document`/g, loadNote(major));

const bootstrapClient = (major) => `"use client";

import { useEffect } from "react";

// ${loadNote(major)}, so it loads in the browser only.
export function BootstrapClient() {
  useEffect(() => {
    import("bootstrap");
  }, []);
  return null;
}
`;

const PAGES_LOAD = `if (typeof window !== "undefined") import("bootstrap");`;
const pagesLoadBlock = (major) => `// ${loadNote(major)}, so it loads in the browser only.\n${PAGES_LOAD}`;

/** Puts `block` after the module's last import (or at the top), with a blank line before it. */
export function appendAfterImports(source, block) {
  const last = [...source.matchAll(/^import\b[\s\S]*?["'][^"'\n]+["'];?[ \t]*$/gm)].at(-1);
  if (!last) return `${block}\n\n${source}`;
  const at = last.index + last[0].length;
  return `${source.slice(0, at)}\n\n${block}${source.slice(at)}`;
}

/** Creates a file that loads Bootstrap's JavaScript; one that's already there only gets its note corrected. */
function placeLoader(cwd, path, contents, major) {
  if (existsSync(join(cwd, path))) return editFile(cwd, path, (src) => renameNote(src, major));
  writeText(join(cwd, path), contents);
  ok(`Created ${path}`);
}

/**
 * Wires the styles into the project for each framework. `ctx` carries the Bootstrap major version
 * and the registry's Bootstrap CDN info.
 */
export function wire(cwd, config, ctx) {
  const { framework } = config;
  const { major } = ctx;
  const styles = config.paths.styles;

  if (framework === "next") {
    const { base, alias } = aliasRoot(cwd, framework);
    const layout = first(cwd, ["tsx", "jsx", "js"].map((ext) => joinPath(base, `app/layout.${ext}`)));
    if (!layout) {
      // Pages Router: global CSS is only allowed in pages/_app.
      const app = first(cwd, ["tsx", "jsx", "js"].map((ext) => joinPath(base, `pages/_app.${ext}`)));
      const appLines = cssImportLines(cwd, framework, app ?? joinPath(base, "pages/_app.tsx"), styles);
      if (!app) {
        printManual("your root layout (app/layout.tsx) or pages/_app.tsx, Bootstrap first", appLines);
        return printManual("the same file, for Bootstrap's JavaScript", [PAGES_LOAD]);
      }
      editFile(cwd, app, (src) => {
        const out = insertImports(src, appLines);
        return /import\s*\(\s*["']bootstrap["']\s*\)/.test(out) ? renameNote(out, major) : appendAfterImports(out, pagesLoadBlock(major));
      });
      return;
    }
    const lines = cssImportLines(cwd, framework, layout, styles);
    const clientPath = joinPath(base, `components/bootstrap-client.${layout.endsWith(".tsx") ? "tsx" : "jsx"}`);
    placeLoader(cwd, clientPath, bootstrapClient(major), major);
    const clientSpec = alias ? `@/${base ? clientPath.slice(base.length + 1) : clientPath}` : relImport(layout, clientPath);
    const clientImport = `import { BootstrapClient } from "${clientSpec.replace(/\.[jt]sx$/, "")}";`;
    editFile(cwd, layout, (src) => {
      let out = insertImports(src, lines);
      if (!out.includes("<BootstrapClient")) {
        if (!out.includes("</body>")) return out;
        out = insertBeforeClosingTag(out, "body", "<BootstrapClient />");
        out = insertImports(out, [clientImport]);
      }
      return out;
    });
    return;
  }

  if (framework === "react") {
    const entry = first(cwd, ["tsx", "jsx", "ts", "js"].map((ext) => `src/main.${ext}`));
    const lines = cssImportLines(cwd, framework, entry ?? "src/main.ts", styles);
    // Client-only apps can import Bootstrap's JavaScript at the top level.
    const all = [...lines, `import "bootstrap";`];
    if (!entry) return printManual("your entry file (src/main.ts), Bootstrap first", all);
    editFile(cwd, entry, (src) => insertImports(src, all));
    return;
  }

  if (framework === "django") return printDjango(styles, ctx);
  wireHtml(cwd, styles, ctx);
}

/** The tags that load Bootstrap from the CDN. */
const cdnTags = ({ major, bootstrap: { css, js } }) => ({
  css: `<link rel="stylesheet" href="${css.href}" integrity="${css.integrity}" crossorigin="anonymous">`,
  // Bootstrap 6's bundle is a module; Bootstrap 5's is a classic script with Popper in it.
  js: `<script${major === 5 ? "" : ` type="module"`} src="${js.src}" integrity="${js.integrity}" crossorigin="anonymous"></script>`,
});

/** Django: prints the tags for the base template, and never edits one. */
function printDjango(styles, ctx) {
  const cdn = cdnTags(ctx);
  // static/css is linked as css/…; the folder above it is what STATICFILES_DIRS has to name.
  const [, folder, name] = styles.match(/^((?:.*\/)?static)\/(.+)$/) ?? [null, styles, ""];
  const links = styleFiles(name).map((f) => `<link rel="stylesheet" href="{% static '${f.replace(/^\//, "")}' %}">`);
  info();
  printManual("the <head> of your base template, Bootstrap first", ["{% load static %}", cdn.css, ...links]);
  printManual("the end of its <body>, for Bootstrap's JavaScript", [cdn.js]);
  printManual(`settings.py, unless STATICFILES_DIRS already has ${folder}/`, [`STATICFILES_DIRS = [BASE_DIR / "${folder}"]`]);
}

/** Plain HTML: links the files from index.html when there is one, else prints the tags. */
function wireHtml(cwd, styles, ctx) {
  const { major, bootstrap: { version } } = ctx;
  const cdn = cdnTags(ctx);
  const links = styleFiles(styles).map((f) => `<link rel="stylesheet" href="${f}">`);
  if (!existsSync(join(cwd, HTML_PAGE))) {
    printManual("each page's <head>, Bootstrap first", [cdn.css, ...links]);
    printManual("the end of <body>, for Bootstrap's JavaScript", [cdn.js]);
    return;
  }
  editFile(cwd, HTML_PAGE, (src) => {
    let out = src;
    const tags = bootstrapTags(src);
    // A page may also preload Bootstrap or import it in a script of its own.
    const loads = (type) => tags.some((t) => t.type === type) || new RegExp(`bootstrap(@[^/"]+)?/dist/${type}/bootstrap[.\\w]*\\.${type}`).test(blankComments(src));
    // CSS and JavaScript of two Bootstrap versions don't work together: move the page's to ours.
    for (const { tag, index, type, rtl, version: linked } of tags) {
      if (!linked || linked === version) continue;
      warn(`${HTML_PAGE} links Bootstrap ${linked}'s ${type === "css" ? "CSS" : "JavaScript"}: moved to ${version}.`);
      let ours = cdn[type];
      if (major === 5) {
        if (/\sdefer\b/i.test(tag)) ours = ours.replace("<script", "<script defer");
        // The hash is the left-to-right file's.
        if (rtl) ours = ours.replace("bootstrap.min.css", "bootstrap.rtl.min.css").replace(/ integrity="[^"]+"/, "");
      }
      const at = index + out.length - src.length; // the tags before it may have changed length
      out = out.slice(0, at) + ours + out.slice(at + tag.length);
    }
    if (tags.some((t) => !t.version)) warn(`${HTML_PAGE} links Bootstrap without a version (a copy of your own?): make sure it's ${version}.`);

    const href = (link) => link.match(/href="([^"]+)"/)[0];
    const missing = links.filter((l) => !out.includes(href(l)));
    if (!loads("css")) missing.unshift(cdn.css);
    out = major === 5 ? insertStyles(out, missing, links.map(href)) : missing.reduce((html, line) => insertBeforeClosingTag(html, "head", line), out);
    return loads("js") ? out : insertBeforeClosingTag(out, "body", cdn.js);
  });
}

/**
 * Adds stylesheet links for Bootstrap 5, where order decides: after the page's Bootstrap link and
 * any of ours (`own`, their href attributes), else before the first stylesheet, so the page's own
 * styles still win.
 */
function insertStyles(html, lines, own) {
  if (!lines.length || !html.includes("</head>")) return html;
  const head = blankComments(html.slice(0, html.indexOf("</head>")));
  const bootstrap = bootstrapTags(head).findLast((t) => t.type === "css");
  const first = head.search(/<link\b[^>]*\brel=["']?stylesheet|<style\b/i);
  if (!bootstrap && first < 0) return lines.reduce((out, line) => insertBeforeClosingTag(out, "head", line), html);
  const last = bootstrap ? Math.max(bootstrap.index, ...own.map((href) => head.indexOf(href))) : first;
  const at = bootstrap ? html.indexOf(">", last) + 1 : first;
  const indent = html.slice(html.lastIndexOf("\n", last) + 1, last).match(/^\s*/)[0];
  const block = lines.join(`\n${indent}`);
  return bootstrap ? `${html.slice(0, at)}\n${indent}${block}${html.slice(at)}` : `${html.slice(0, at)}${block}\n${indent}${html.slice(at)}`;
}
