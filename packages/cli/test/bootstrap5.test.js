// Bootstrap 5.3 projects: init --bootstrap 5, and what add, diff and list do in one.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HTML, NEXT, VUE, json, project, read, root, run } from "./helpers.js";

const REACT = {
  "package.json": `{ "name": "react-app", "private": true, "dependencies": { "react": "19.0.0" } }\n`,
  "src/main.jsx": `import "./index.css";\n`,
};
const NUXT = {
  "package.json": `{ "name": "nuxt-app", "private": true, "dependencies": { "nuxt": "3.15.0" } }\n`,
  "nuxt.config.ts": `export default defineNuxtConfig({\n  css: ["~/assets/site.css"],\n})\n`,
};
const ANGULAR = {
  "package.json": `{ "name": "ng-app", "private": true, "dependencies": { "@angular/core": "20.0.0" } }\n`,
  "tsconfig.json": "{}\n",
  "angular.json": `{ "projects": { "app": { "architect": { "build": { "options": { "browser": "src/main.ts", "styles": ["src/styles.css"] } } } } } }\n`,
  "src/main.ts": `import { bootstrapApplication } from "@angular/platform-browser";\nimport { App } from "./app/app";\nbootstrapApplication(App);\n`,
  "src/app/app.ts": `import { Component } from "@angular/core";\n\nexport class App {}\n`,
};
const CDN = "https://cdn.jsdelivr.net/npm";
const page = (head = "", body = "") => ({ "index.html": `<!doctype html>\n<html lang="en">\n<head>\n${head}</head>\n<body>\n${body}</body>\n</html>\n` });
const css = (version) => `  <link rel="stylesheet" href="${CDN}/bootstrap@${version}/dist/css/bootstrap.min.css">\n`;
const js = (version) => `  <script src="${CDN}/bootstrap@${version}/dist/js/bootstrap.bundle.min.js"></script>\n`;

/** Every file of a project, to check that a refusal changed none. */
const snapshot = (dir) =>
  Object.fromEntries(
    readdirSync(dir, { recursive: true, withFileTypes: true })
      .filter((e) => e.isFile())
      .map((e) => [join(e.parentPath, e.name), readFileSync(join(e.parentPath, e.name), "utf8")]),
  );
function refuses(dir, args) {
  const before = snapshot(dir);
  const res = run(dir, args);
  expect(res.status).toBe(1);
  expect(snapshot(dir)).toEqual(before);
  return res.out;
}
function setUp(files, major, ...components) {
  const dir = project(files);
  expect(run(dir, ["init", "-y", "--no-install", "--bootstrap", major]).status).toBe(0);
  if (components.length) expect(run(dir, ["add", ...components, "--no-install"]).status).toBe(0);
  return dir;
}

describe("init --bootstrap 5", () => {
  it.each([
    ["Next.js", NEXT, "components/ui/button.tsx", true],
    ["React", REACT, "src/components/ui/button.tsx", false],
    ["Vue", VUE, "src/components/ui/button/utils.ts", false],
    ["Nuxt", NUXT, "components/ui/button/utils.ts", false],
    ["Angular", ANGULAR, "src/app/ui/button.ts", true],
  ])("sets up %s and adds button", (_, files, button, typescript) => {
    const dir = project(files);
    const init = run(dir, ["init", "-y", "--no-install", "--bootstrap", "5"]);
    expect(init.status).toBe(0);
    expect(init.out).toContain("Bootstrap: 5.3.9");
    expect(init.out).toContain("npm install --save-exact bootstrap@5.3.9");
    expect(init.out).toContain("npm install @popperjs/core@^2.11.8");
    expect(init.out.includes("npm install --save-dev @types/bootstrap@^5.2.10")).toBe(typescript);

    const config = json(dir, "components.json");
    expect(config.bootstrap).toBe("5.3.9");
    expect(config.registry).toMatch(/\/dist\/registry$/);
    expect(read(dir, `${config.paths.styles}/bridge.css`)).toContain("for Bootstrap 5.3 */");

    expect(run(dir, ["add", "button"]).status).toBe(0);
    expect(read(dir, button)).toContain("btn-outline-secondary");
    expect(read(dir, button)).not.toContain("btn-solid");
    expect(run(dir, ["diff"]).status).toBe(0);
    // A second init follows components.json.
    const again = run(dir, ["init", "-y", "--no-install"]);
    expect(again.status).toBe(0);
    expect(again.out).not.toContain("Updated");
  });

  it("wires the same entry files as Bootstrap 6, with its own version in the comments", () => {
    const next = setUp(NEXT, "5");
    expect(read(next, "components/bootstrap-client.tsx")).toContain("// Bootstrap 5's JavaScript reads `document`");
    expect(read(next, "app/layout.tsx")).toContain("<BootstrapClient />");
    const pages = setUp({ "package.json": NEXT["package.json"], "pages/_app.jsx": "export default function App() {}\n" }, "5");
    expect(read(pages, "pages/_app.jsx")).toContain("// Bootstrap 5's JavaScript reads `document`");
    expect(read(setUp(REACT, "5"), "src/main.jsx")).toMatch(/bootstrap\.min\.css";\n[\s\S]*import "bootstrap";\nimport "\.\/index\.css";/);
    expect(read(setUp(VUE, "5"), "src/main.ts")).toContain(`import "bootstrap";`);
    const nuxt = setUp(NUXT, "5");
    expect(read(nuxt, "plugins/bootstrap.client.ts")).toContain("// Bootstrap 5's JavaScript reads `document`");
    expect(read(nuxt, "nuxt.config.ts")).toMatch(/css: \["bootstrap\/dist\/css\/bootstrap\.min\.css", .*"~\/assets\/site\.css"\]/);
    const angular = setUp(ANGULAR, "5");
    expect(json(angular, "angular.json").projects.app.architect.build.options.styles[0]).toBe("node_modules/bootstrap/dist/css/bootstrap.min.css");
    expect(read(angular, "src/app/app.ts")).toContain(`afterNextRender(() => import("bootstrap"))`);
  });

  it("leaves package ranges alone that already give the versions it needs", () => {
    const deps = (bootstrap) => ({
      ...NEXT,
      "package.json": JSON.stringify({ dependencies: { next: "15.0.0", bootstrap, "@popperjs/core": "^2.11.6" }, devDependencies: { "@types/bootstrap": "^5.2.10" } }),
    });
    for (const range of ["^5.3.0", "~5.3.3", "5.3.x", "5.3.9", "^5.3.12"]) {
      expect(run(project(deps(range)), ["init", "-y", "--no-install", "--bootstrap", "5"]).out).not.toContain("npm install");
    }
    for (const range of ["^5.2.0", "5.3.0", "^4.6.0", "^6.0.0-alpha.2"]) {
      const { out } = run(project(deps(range)), ["init", "-y", "--no-install", "--bootstrap", "5"]);
      expect(out).toContain(`package.json has bootstrap ${range}, and shadcn-bootstrap needs bootstrap 5.3.9.`);
      expect(out).toContain("npm install --save-exact bootstrap@5.3.9");
    }
  });

  it("pins Bootstrap when package.json has a tag that resolves to another version", () => {
    const files = (declared, installed) => ({
      ...NEXT,
      "package.json": JSON.stringify({ dependencies: { next: "15.0.0", bootstrap: declared } }),
      ...(installed ? { "node_modules/bootstrap/package.json": JSON.stringify({ version: installed }) } : {}),
    });
    const init = (dir, major) => run(dir, ["init", "-y", "--no-install", "--bootstrap", major]).out;
    expect(init(project(files("latest", "5.3.9")), "6")).toContain("npm install --save-exact bootstrap@6.0.0-alpha.2");
    expect(init(project(files("next", "6.0.0-alpha.2")), "5")).toContain("npm install --save-exact bootstrap@5.3.9");
    expect(init(project(files("latest")), "5")).toContain("npm install --save-exact bootstrap@5.3.9");
    expect(init(project(files("latest", "5.3.9")), "5")).not.toContain("bootstrap@5.3.9");
    expect(init(project(files("workspace:*")), "6")).not.toContain("--save-exact bootstrap@");
  });

  it("refuses other versions, and the flag on other commands", () => {
    const dir = project(HTML);
    expect(refuses(dir, ["init", "--bootstrap", "4"])).toContain(`--bootstrap takes 5 or 6, not "4"`);
    expect(refuses(dir, ["init", "--bootstrap"])).toContain("--bootstrap needs a value");
    expect(refuses(dir, ["add", "button", "--bootstrap", "5"])).toContain("--bootstrap is for init");
    expect(run(dir, ["--help"]).out).toContain("--bootstrap <5|6>");
  });
});

describe("init --bootstrap 5 in plain HTML", () => {
  const order = (html, ...parts) => {
    const at = parts.map((p) => html.indexOf(p));
    expect(at).not.toContain(-1);
    expect(at).toEqual([...at].sort((a, b) => a - b));
  };

  it("links Bootstrap 5, then the tokens and bridge, before the page's own styles", () => {
    const dir = setUp(page(`  <title>Demo</title>\n  <link rel="stylesheet" href="site.css">\n`), "5");
    const html = read(dir, "index.html");
    order(html, "<title>", "bootstrap@5.3.9/dist/css/bootstrap.min.css", "css/tokens.css", "css/bridge.css", "css/components/index.css", "site.css", "</head>", "bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js", "</body>");
    expect(html).toMatch(/\n {2}<script src="[^"]+bootstrap\.bundle\.min\.js" integrity="sha384-[^"]+" crossorigin="anonymous"><\/script>\n/);
    expect(html).not.toContain("module");
    expect(html).toContain(`\n  <link rel="stylesheet" href="css/bridge.css">\n`);
    const again = run(dir, ["init", "-y"]);
    expect(again.status).toBe(0);
    expect(read(dir, "index.html")).toBe(html);
  });

  it("moves the page's Bootstrap links to one version, and keeps their place", () => {
    const dir = setUp(page(`${css("5.1.3")}  <link rel="stylesheet" href="site.css">\n`, js("5.3.0")), "5");
    const html = read(dir, "index.html");
    expect(html.match(/bootstrap@[\d.]+/g)).toEqual(["bootstrap@5.3.9", "bootstrap@5.3.9"]);
    order(html, "bootstrap.min.css", "css/tokens.css", "css/components/index.css", "site.css");

    const v6 = setUp(HTML, "6");
    expect(run(v6, ["init", "-y", "--bootstrap", "5", "--overwrite"]).status).toBe(0);
    expect(read(v6, "index.html")).not.toMatch(/bootstrap@6|type="module"/);
  });

  it("keeps a right-to-left stylesheet and a deferred script", () => {
    const rtl = `  <script defer src="${CDN}/bootstrap@5.2.0/dist/js/bootstrap.bundle.min.js"></script>\n${css("5.2.0").replace("bootstrap.min", "bootstrap.rtl.min")}`;
    const html = read(setUp(page(rtl), "5"), "index.html");
    expect(html).toContain(`<link rel="stylesheet" href="${CDN}/bootstrap@5.3.9/dist/css/bootstrap.rtl.min.css" crossorigin="anonymous">`);
    expect(html).toContain(`<script defer src="${CDN}/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"`);
  });

  it("leaves comments, preloads and other packages alone", () => {
    const preload = `  <link rel="preload" as="script" href="${CDN}/bootstrap@5.1.3/dist/js/bootstrap.bundle.min.js">\n`;
    const icons = `  <link rel="stylesheet" href="${CDN}/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">\n`;
    const old = `  <!-- ${css("4.6.2").trim()} -->\n`;
    const html = read(setUp(page(`${old}${preload}${icons}${css("5.1.3")}`, js("5.1.3")), "5"), "index.html");
    for (const kept of [old, preload, icons]) expect(html).toContain(kept);
    order(html, old, icons, "bootstrap@5.3.9/dist/css/bootstrap.min.css", "css/tokens.css", "bootstrap@5.3.9/dist/js");
    expect(html).not.toMatch(/\n {2}<(link rel="stylesheet"|script)[^>]+bootstrap@5\.1/);
    // A stylesheet in a comment is no place to add ours either.
    const only = read(setUp(page(old), "5"), "index.html");
    expect(only).toContain(old);
    expect(only).toContain("bootstrap@5.3.9/dist/css/bootstrap.min.css");
  });

  it("asks you to check a copy of Bootstrap whose version it can't see", () => {
    const dir = project(page(`  <link rel="stylesheet" href="vendor/bootstrap.min.css">\n`));
    const init = run(dir, ["init", "-y", "--bootstrap", "5"]);
    expect(init.out).toContain("make sure it's 5.3.9");
    expect(read(dir, "index.html")).not.toContain("dist/css/bootstrap");
  });

  it("prints the tags when there's no page", () => {
    const { out } = run(project({}), ["init", "-y", "--bootstrap", "5"]);
    expect(out).toContain(`<script src="${CDN}/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"`);
  });
});

describe("init in a project that already uses Bootstrap 5", () => {
  it.each([
    ["package.json", { ...NEXT, "package.json": `{ "dependencies": { "next": "15.0.0", "bootstrap": "^5.3.8" } }\n` }, "package.json has bootstrap ^5.3.8"],
    ["the installed package", { ...NEXT, "package.json": `{ "dependencies": { "next": "15.0.0", "bootstrap": "latest" } }\n`, "node_modules/bootstrap/package.json": `{ "version": "5.3.9" }\n` }, "package.json has bootstrap latest"],
    ["a CDN link", page(css("5.3.3")), "index.html links Bootstrap 5.3.3"],
    ["a cdnjs script", page("", `  <script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.2.1/js/bootstrap.min.js"></script>\n`), "index.html links Bootstrap 5.2.1"],
  ])("stops at %s and asks for the version", (_, files, found) => {
    const out = refuses(project(files), ["init", "-y", "--no-install"]);
    expect(out).toContain(found);
    expect(out).toContain("init --bootstrap 5");
    expect(out).toContain("init --bootstrap 6");
  });

  it("sets up Bootstrap 6 everywhere else, as before", () => {
    for (const files of [HTML, page(css("6.0.0-alpha.2")), NEXT]) {
      const dir = project(files);
      const init = run(dir, ["init", "-y", "--no-install"]);
      expect(init.status).toBe(0);
      expect(init.out).not.toContain("Bootstrap: ");
      expect(json(dir, "components.json").bootstrap).toMatch(/^6\./);
    }
  });

  it("doesn't load Bootstrap 6's JavaScript twice when the page's own module imports it", () => {
    const own = `  <script type="module">import { Dialog } from "${CDN}/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js";</script>\n`;
    const html = read(setUp(page("", own), "6"), "index.html");
    expect(html).toContain(own);
    expect(html.match(/bootstrap\.bundle\.min\.js/g)).toHaveLength(1);
  });

  it("moves it to Bootstrap 6 with --bootstrap 6", () => {
    const html = read(setUp(page(css("5.3.3"), js("5.3.3")), "6"), "index.html");
    expect(html).not.toContain("bootstrap@5");
    expect(html).toContain(`<script type="module" src="${CDN}/bootstrap@6`);
  });
});

describe("switching a set-up project", () => {
  it("needs --overwrite, then says what to copy again and what Bootstrap 5 doesn't have", () => {
    const dir = setUp(NEXT, "6", "button", "select");
    expect(refuses(dir, ["init", "-y", "--no-install", "--bootstrap", "5"])).toContain("Pass --overwrite");

    const { status, out } = run(dir, ["init", "-y", "--no-install", "--bootstrap", "5", "--overwrite"]);
    expect(status).toBe(0);
    expect(out).toMatch(/select is Bootstrap 6 only\. \S.*\n\s+Its files are still there: styles\/components\/select\.css, components\/ui\/select\.tsx/);
    expect(out).toContain(`take @import "./select.css"; out of styles/components/index.css`);
    const command = out.match(/npx shadcn-bootstrap (add .* --overwrite)/)[1];
    expect(command).toContain("button");
    expect(command).not.toContain("select");
    expect(read(dir, "components/bootstrap-client.tsx")).toContain("Bootstrap 5's JavaScript");
    expect(run(dir, [...command.split(" "), "--no-install"]).status).toBe(0);
    expect(read(dir, "components/ui/button.tsx")).not.toContain("btn-solid");
    expect(run(dir, ["diff"]).out).toContain("select is Bootstrap 6 only");
    expect(run(dir, ["diff", "select"]).out).toContain("select is Bootstrap 6 only");
  });

  it("reports blocks, and goes back to Bootstrap 6", () => {
    const dir = setUp(HTML, "6", "button", "login-01");
    const down = run(dir, ["init", "-y", "--bootstrap", "5", "--overwrite"]);
    expect(down.out).toContain("login-01 is Bootstrap 6 only.");
    expect(refuses(dir, ["init", "-y", "--bootstrap", "6"])).toContain("set up for Bootstrap 5");
    const up = run(dir, ["init", "-y", "--bootstrap", "6", "--overwrite"]);
    expect(up.out).toContain("add button login-01 --overwrite");
    expect(json(dir, "components.json").bootstrap).toMatch(/^6\./);
  });

  it("reads a components.json without a version as Bootstrap 6", () => {
    const dir = setUp(HTML, "6");
    const { bootstrap, ...old } = json(dir, "components.json");
    writeFileSync(join(dir, "components.json"), JSON.stringify(old));
    expect(run(dir, ["list"]).out).not.toContain("Bootstrap 6 only");
    expect(run(dir, ["init", "-y"]).status).toBe(0);
    expect(json(dir, "components.json").bootstrap).toBe(bootstrap);
  });
});

describe("add and list in a Bootstrap 5 project", () => {
  it("stops at a Bootstrap 6 component or block before writing anything", () => {
    const dir = setUp(NEXT, "5");
    const out = refuses(dir, ["add", "button", "select", "login-01", "--no-install"]);
    expect(out).toContain("Bootstrap 6 only");
    expect(out).toContain("select: Use native-select");
    expect(out).toContain("login-01: blocks");
    expect(refuses(dir, ["add", "buton"])).toContain("Not in the registry");
  });

  it("lists what Bootstrap 5 has and what it doesn't", () => {
    const { out } = run(setUp(HTML, "5", "button"), ["list"]);
    const [has, only6] = out.split("Bootstrap 6 only");
    expect(has).toContain("Components for Bootstrap 5");
    expect(has).toMatch(/✔ button\s+installed/);
    expect(only6).toMatch(/^\s+select\s+Use native-select/m);
    expect(out).not.toContain("login-01");
  });
});

describe("a registry of someone else's", () => {
  afterEach(() => vi.unstubAllGlobals());

  const serve = (files) =>
    vi.stubGlobal("fetch", async (url) => {
      const file = files[url.replace("https://registry.test/r/", "")];
      return file ? new Response(JSON.stringify(file)) : new Response("missing", { status: 404, statusText: "Not Found" });
    });
  const config = { bootstrap: "5.3.9", registry: "https://registry.test/r", framework: "html", theme: "zinc", paths: { styles: "css" }, installed: {} };
  const load = (path) => import(join(root, "dist/bin", path));

  it("says so when it has nothing for Bootstrap 5", async () => {
    serve({ "registry.json": { version: "9.9.9", components: [] } });
    const { openRegistry } = await load("registry.js");
    await expect(openRegistry("https://registry.test/r", 5)).rejects.toThrow(/has no components for Bootstrap 5\.\n.*--registry/);
  });

  it("stops at a component that depends on a Bootstrap 6 one", async () => {
    serve({
      "v5/registry.json": { version: "9.9.9", components: [{ name: "picker", registryDependencies: ["select"] }], blocks: [], unsupported: { select: "Use native-select." } },
    });
    const { add } = await load("commands/add.js");
    const dir = project({ "components.json": JSON.stringify(config) });
    const before = snapshot(dir);
    await expect(add(dir, ["picker"], {})).rejects.toThrow("picker depends on select, which is Bootstrap 6 only. Use native-select.");
    expect(snapshot(dir)).toEqual(before);
  });
});
