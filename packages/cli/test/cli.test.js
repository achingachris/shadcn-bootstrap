import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");
const cli = join(root, "dist/bin/cli.js");

function write(dir, files) {
  for (const [path, contents] of Object.entries(files)) {
    const file = join(dir, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, contents);
  }
}

function run(cwd, args) {
  const res = spawnSync(process.execPath, [cli, ...args, "--cwd", cwd], { encoding: "utf8" });
  return { status: res.status, out: `${res.stdout}${res.stderr}` };
}

const read = (dir, path) => readFileSync(join(dir, path), "utf8");
const json = (dir, path) => JSON.parse(read(dir, path));
const sha256 = (s) => createHash("sha256").update(s).digest("hex");

const NEXT = {
  "package.json": `{ "name": "next-app", "private": true, "dependencies": { "next": "15.0.0", "react": "19.0.0" } }\n`,
  "tsconfig.json": `{ "compilerOptions": { "paths": { "@/*": ["./*"] } } }\n`,
  "app/layout.tsx": `export default function RootLayout({ children }) {\n  return (\n    <html lang="en">\n      <body>{children}</body>\n    </html>\n  );\n}\n`,
};
const HTML = { "index.html": `<!doctype html>\n<html lang="en">\n<head>\n</head>\n<body>\n</body>\n</html>\n` };
const VUE = {
  "package.json": `{ "name": "vue-app", "private": true, "dependencies": { "vue": "3.5.0" } }\n`,
  "src/main.ts": `import { createApp } from "vue";\n`,
};

function project(files) {
  const dir = mkdtempSync(join(tmpdir(), "sb-cli-"));
  write(dir, files);
  return dir;
}

describe("CLI", () => {
  it("inits and adds button in a plain HTML folder, then leaves a second init alone", () => {
    const dir = project({
      "index.html": `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Demo</title>
</head>
<body>
  <h1>Hi</h1>
</body>
</html>
`,
    });
    const init = run(dir, ["init", "-y"]);
    expect(init.status).toBe(0);
    expect(init.out).toContain("Detected: Plain HTML");
    expect(init.out).toContain("Updated index.html");
    const html = readFileSync(join(dir, "index.html"), "utf8");
    expect(html).toContain(`  <link rel="stylesheet" href="css/tokens.css">\n  <link rel="stylesheet" href="css/bridge.css">`);
    expect(html).toContain(`  <script type="module" src=`);

    const add = run(dir, ["add", "button"]);
    expect(add.status).toBe(0);
    expect(readFileSync(join(dir, "css/components/index.css"), "utf8")).toContain('@import "./button.css"');

    const config = join(dir, "components.json");
    const before = statSync(config).mtimeMs;
    const again = run(dir, ["init", "-y"]);
    expect(again.status).toBe(0);
    expect(again.out).not.toContain("Updated components.json");
    expect(statSync(config).mtimeMs).toBe(before);
  });

  it("wires a one-line Next.js body and copies button", () => {
    const dir = project({
      "package.json": `{ "name": "next-app", "private": true, "dependencies": { "next": "15.0.0", "react": "19.0.0" } }\n`,
      "next.config.ts": "export default {}\n",
      "tsconfig.json": `{ "compilerOptions": { "paths": { "@/*": ["./*"] } } }\n`,
      "app/layout.tsx": `export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
`,
    });
    expect(run(dir, ["init", "-y", "--no-install"]).status).toBe(0);
    const layout = readFileSync(join(dir, "app/layout.tsx"), "utf8");
    expect(layout).toContain("<BootstrapClient />");
    expect(layout).toContain("{children}");
    expect(layout).not.toMatch(/<body>\{children\}\s*<BootstrapClient/);
    expect(run(dir, ["add", "button"]).status).toBe(0);
    expect(readFileSync(join(dir, "components/ui/button.tsx"), "utf8")).toContain("btn-solid");
  });

  it("inits React, Vue, Nuxt and Angular fixtures and adds button", () => {
    const react = project({
      "package.json": `{ "name": "react-app", "private": true, "dependencies": { "react": "19.0.0" } }\n`,
      "vite.config.ts": "export default {}\n",
      "tsconfig.json": `{ "compilerOptions": { "paths": { "@/*": ["./src/*"] } } }\n`,
      "src/main.tsx": `import "./index.css";\n`,
    });
    expect(run(react, ["init", "-y", "--no-install"]).status).toBe(0);
    expect(run(react, ["add", "button"]).status).toBe(0);
    expect(readFileSync(join(react, "src/main.tsx"), "utf8")).toContain(`@/styles/tokens.css`);
    expect(readFileSync(join(react, "src/components/ui/button.tsx"), "utf8")).toContain(`@/lib/utils`);

    const vue = project({
      "package.json": `{ "name": "vue-app", "private": true, "dependencies": { "vue": "3.5.0" } }\n`,
      "vite.config.ts": "export default {}\n",
      "tsconfig.json": `{ "compilerOptions": { "paths": { "@/*": ["./src/*"] } } }\n`,
      "src/main.ts": `import { createApp } from "vue";\nimport "./style.css";\n`,
    });
    expect(run(vue, ["init", "-y", "--no-install"]).status).toBe(0);
    expect(run(vue, ["add", "button"]).status).toBe(0);
    expect(readFileSync(join(vue, "src/components/ui/button/Button.vue"), "utf8")).toContain("buttonVariants");

    const nuxt = project({
      "package.json": `{ "name": "nuxt-app", "private": true, "dependencies": { "nuxt": "3.15.0", "vue": "3.5.0" } }\n`,
      "nuxt.config.ts": `export default defineNuxtConfig({\n  compatibilityDate: "2025-01-01",\n})\n`,
    });
    expect(run(nuxt, ["init", "-y", "--no-install"]).status).toBe(0);
    expect(run(nuxt, ["add", "button"]).status).toBe(0);
    expect(readFileSync(join(nuxt, "nuxt.config.ts"), "utf8")).toContain("~/assets/css/tokens.css");
    expect(readFileSync(join(nuxt, "plugins/bootstrap.client.ts"), "utf8")).toContain(`import("bootstrap")`);

    const angular = project({
      "package.json": `{ "name": "ng-app", "private": true, "dependencies": { "@angular/core": "20.0.0" } }\n`,
      "angular.json": `{ "projects": { "app": { "architect": { "build": { "options": { "browser": "src/main.ts", "styles": ["src/styles.css"] } } } } } }\n`,
      "src/main.ts": `import { bootstrapApplication } from "@angular/platform-browser";
import { App } from "./app/app";
bootstrapApplication(App);
`,
      "src/app/app.ts": `import { Component } from "@angular/core";

export class App {}
`,
      "src/styles.css": "",
    });
    const ngInit = run(angular, ["init", "-y", "--no-install"]);
    expect(ngInit.status).toBe(0);
    expect(ngInit.out).toContain("Updated src/app/app.ts");
    expect(readFileSync(join(angular, "src/app/app.ts"), "utf8")).toContain(`afterNextRender(() => import("bootstrap"))`);
    expect(run(angular, ["add", "button"]).status).toBe(0);
    expect(readFileSync(join(angular, "src/app/ui/button.ts"), "utf8")).toContain("sbButton");
  });

  it("refuses to overwrite an edited component", () => {
    const dir = project({
      "package.json": `{ "name": "react-app", "private": true, "dependencies": { "react": "19.0.0" } }\n`,
      "vite.config.ts": "export default {}\n",
      "src/main.tsx": `import "./index.css";\n`,
    });
    expect(run(dir, ["init", "-y", "--no-install"]).status).toBe(0);
    expect(run(dir, ["add", "button"]).status).toBe(0);
    writeFileSync(join(dir, "src/components/ui/button.tsx"), `${readFileSync(join(dir, "src/components/ui/button.tsx"), "utf8")}// edited\n`);
    const again = run(dir, ["add", "button"]);
    expect(again.status).toBe(1);
    expect(again.out).toContain("local changes");
  });

  it("prints the documented flags only and refuses a --cwd that doesn't exist", () => {
    const dir = project(HTML);
    const bad = run(dir, ["list", "--no-foo"]);
    expect(bad.status).toBe(1);
    expect(bad.out).toContain("Unknown option --no-foo");
    const missing = join(dir, "nope");
    const res = spawnSync(process.execPath, [cli, "init", "-y", "--cwd", missing], { encoding: "utf8" });
    expect(res.status).toBe(1);
    expect(res.stderr).toContain("there's no folder");
    expect(existsSync(missing)).toBe(false);
  });
});

describe("init", () => {
  it("warns about another Bootstrap and pins the one shadcn-bootstrap needs", () => {
    const dir = project({
      "package.json": `{ "name": "app", "private": true, "dependencies": { "react": "19.0.0", "bootstrap": "^5.3.8" } }\n`,
      "src/main.tsx": `import "./index.css";\n`,
    });
    const init = run(dir, ["init", "-y", "--no-install"]);
    expect(init.status).toBe(0);
    expect(init.out).toContain("package.json has bootstrap ^5.3.8");
    expect(init.out).toMatch(/npm install --save-exact bootstrap@6\.\d+\.\d+/);
  });

  it("accepts a caret range on the right Bootstrap version", () => {
    const { version } = json(root, "dist/registry/registry.json").bootstrap;
    const dir = project({
      "package.json": `{ "name": "app", "private": true, "dependencies": { "react": "19.0.0", "bootstrap": "^${version}" } }\n`,
      "src/main.tsx": `import "./index.css";\n`,
    });
    const init = run(dir, ["init", "-y", "--no-install"]);
    expect(init.out).not.toContain("bootstrap@");
  });

  it("writes shadcn-bootstrap.json next to shadcn/ui's components.json and never touches it", () => {
    const shadcn = `{ "$schema": "https://ui.shadcn.com/schema.json", "style": "new-york", "aliases": { "ui": "@/components/ui" } }\n`;
    const dir = project({ ...NEXT, "components.json": shadcn });
    const first = run(dir, ["init", "-y", "--no-install"]);
    expect(first.status).toBe(0);
    expect(first.out).toContain("Wrote shadcn-bootstrap.json");
    expect(read(dir, "components.json")).toBe(shadcn);
    expect(json(dir, "shadcn-bootstrap.json").framework).toBe("next");
    expect(run(dir, ["init", "-y", "--no-install", "--base", "slate"]).status).toBe(0);
    expect(read(dir, "components.json")).toBe(shadcn);
    expect(run(dir, ["add", "card"]).status).toBe(0);
    expect(json(dir, "shadcn-bootstrap.json").installed.card).toBeDefined();
  });

  it("keeps keys of its own config that it doesn't use", () => {
    const dir = project(HTML);
    run(dir, ["init", "-y"]);
    const config = json(dir, "components.json");
    writeFileSync(join(dir, "components.json"), JSON.stringify({ ...config, mine: "keep" }, null, 2));
    run(dir, ["init", "-y"]);
    expect(json(dir, "components.json").mine).toBe("keep");
  });

  it("won't switch base color over an edited tokens.css without --overwrite", () => {
    const dir = project(HTML);
    run(dir, ["init", "-y"]);
    writeFileSync(join(dir, "css/tokens.css"), `${read(dir, "css/tokens.css")}/* mine */\n`);
    const refused = run(dir, ["init", "--base", "slate"]);
    expect(refused.status).toBe(1);
    expect(refused.out).toContain("can't switch from zinc to slate");
    expect(json(dir, "components.json").theme).toBe("zinc");
    expect(run(dir, ["init", "--base", "slate", "--overwrite"]).status).toBe(0);
    expect(json(dir, "components.json").theme).toBe("slate");
    expect(read(dir, "css/tokens.css")).toContain("base=slate");
  });

  it("wires the Pages Router through pages/_app", () => {
    const dir = project({
      "package.json": `{ "name": "pages-app", "private": true, "dependencies": { "next": "15.0.0", "react": "19.0.0" } }\n`,
      "pages/_app.tsx": `import type { AppProps } from "next/app";\n\nexport default function App({ Component, pageProps }: AppProps) {\n  return <Component {...pageProps} />;\n}\n`,
    });
    expect(run(dir, ["init", "-y", "--no-install"]).out).toContain("Updated pages/_app.tsx");
    const app = read(dir, "pages/_app.tsx");
    expect(app).toContain(`import "bootstrap/dist/css/bootstrap.min.css";`);
    expect(app).toContain(`if (typeof window !== "undefined") import("bootstrap");`);
    expect(run(dir, ["init", "-y", "--no-install"]).out).not.toContain("Updated pages/_app.tsx");
  });

  it("keeps Nuxt from registering each component's index.ts, unless the app configures components itself", () => {
    const dir = project({
      "package.json": `{ "name": "nuxt-app", "private": true, "dependencies": { "nuxt": "4.0.0" } }\n`,
      "app/app.vue": "<template><NuxtPage /></template>\n",
      "nuxt.config.ts": `export default defineNuxtConfig({\n  devtools: { enabled: true },\n})\n`,
    });
    run(dir, ["init", "-y", "--no-install"]);
    expect(read(dir, "nuxt.config.ts")).toContain(`components: [{ path: "~/components", ignore: ["ui/**/index.ts"] }],`);

    const own = project({
      "package.json": `{ "name": "nuxt-app", "private": true, "dependencies": { "nuxt": "3.15.0" } }\n`,
      "nuxt.config.ts": `export default defineNuxtConfig({\n  components: { global: true },\n})\n`,
    });
    const init = run(own, ["init", "-y", "--no-install"]);
    expect(init.out).toContain(`ignore: ["ui/**/index.ts"]`);
    expect(read(own, "nuxt.config.ts")).toContain("components: { global: true }");
    expect(read(own, "nuxt.config.ts")).not.toContain("ignore:");
  });

  it("leaves Angular libraries alone and adds the styles to Karma's test target", () => {
    const dir = project({
      "package.json": `{ "name": "ng", "private": true, "dependencies": { "@angular/core": "20.0.0" } }\n`,
      "angular.json": JSON.stringify({
        projects: {
          app: {
            projectType: "application",
            architect: {
              build: { options: { browser: "src/main.ts", styles: ["src/styles.css"] } },
              test: { builder: "@angular/build:karma", options: { styles: ["src/styles.css"] } },
            },
          },
          lib: { projectType: "library", architect: { build: { builder: "@angular/build:ng-packagr", options: { project: "ng-package.json" } } } },
        },
      }, null, 4),
      "src/main.ts": `import { bootstrapApplication } from "@angular/platform-browser";\nimport { App } from "./app/app";\nbootstrapApplication(App);\n`,
      "src/app/app.ts": `import { Component, Inject } from "@angular/core";\nexport class App {\n  constructor(@Inject(DOCUMENT) private doc: Document) {}\n}\n`,
    });
    expect(run(dir, ["init", "-y", "--no-install"]).status).toBe(0);
    const ng = json(dir, "angular.json");
    expect(ng.projects.lib.architect.build.options.styles).toBeUndefined();
    expect(ng.projects.app.architect.test.options.styles).toContain("src/styles/tokens.css");
    expect(read(dir, "angular.json")).toMatch(/^\{\n {4}"projects"/);
    expect(read(dir, "src/app/app.ts")).toContain(`private doc: Document) {\n    afterNextRender(() => import("bootstrap"));\n  }`);
  });
});

describe("add", () => {
  it("names the block a shared file belongs to, and hands it over with --overwrite", () => {
    const dir = project(NEXT);
    run(dir, ["init", "-y", "--no-install"]);
    expect(run(dir, ["add", "sidebar-01", "--no-install"]).status).toBe(0);
    const clash = run(dir, ["add", "sidebar-02", "--no-install"]);
    expect(clash.status).toBe(1);
    expect(clash.out).toContain("app/dashboard/page.tsx belongs to sidebar-01");
    expect(clash.out).not.toContain("wasn't written by shadcn-bootstrap");
    expect(run(dir, ["add", "sidebar-02", "--overwrite", "--no-install"]).status).toBe(0);
    const config = json(dir, "components.json");
    expect(config.installed["sidebar-01"].files["app/dashboard/page.tsx"]).toBeUndefined();
    expect(config.installed["sidebar-02"].files["app/dashboard/page.tsx"]).toBeDefined();
    expect(run(dir, ["diff"]).status).toBe(0);
  });

  it("pins a block's bare bootstrap dependency", () => {
    const dir = project(NEXT);
    run(dir, ["init", "-y", "--no-install"]);
    const add = run(dir, ["add", "sidebar-13", "--no-install"]);
    expect(add.out).toMatch(/npm install --save-exact bootstrap@6\.\d+\.\d+/);
    expect(add.out).not.toMatch(/npm install bootstrap\b/);
  });

  it("reads --registry for this run", () => {
    const dir = project(HTML);
    run(dir, ["init", "-y"]);
    const add = run(dir, ["add", "card", "--registry", "http://127.0.0.1:9/registry"]);
    expect(add.status).toBe(1);
    expect(add.out).toContain("Could not reach http://127.0.0.1:9/registry/registry.json");
  });

  it("adds a block's Vue version: its page in src/pages/, its parts in src/components/", () => {
    const dir = project(VUE);
    run(dir, ["init", "-y", "--no-install"]);
    const add = run(dir, ["add", "button", "sidebar-07", "--no-install"]);
    expect(add.status).toBe(0);
    expect(add.out).not.toContain("Not available for Vue (Vite) yet");
    expect(existsSync(join(dir, "src/components/ui/button/Button.vue"))).toBe(true);
    expect(existsSync(join(dir, "src/pages/dashboard/index.vue"))).toBe(true);
    expect(existsSync(join(dir, "src/components/AppSidebar.vue"))).toBe(true);
    expect(add.out).toContain("npm install @lucide/vue");
  });

  it("handles plain HTML: grid has nothing to copy, footers write footer.html, no npm packages", () => {
    const dir = project(HTML);
    run(dir, ["init", "-y"]);
    const add = run(dir, ["add", "grid", "footer-01", "sidebar-07"]);
    expect(add.status).toBe(0);
    expect(add.out).toContain("grid has nothing to copy for Plain HTML");
    expect(add.out).toContain("Created footer.html");
    expect(add.out).not.toContain("lucide-react");
    expect(read(dir, "index.html")).not.toContain("footer");
    expect(json(dir, "components.json").installed.grid).toBeUndefined();
  });

  it("keeps a file it didn't write in a dependency, without recording it", () => {
    const dir = project({ ...NEXT, "components/ui/button.tsx": "export function Button() {}\n" });
    run(dir, ["init", "-y", "--no-install"]);
    const add = run(dir, ["add", "login-01", "--no-install"]);
    expect(add.status).toBe(0);
    expect(add.out).toContain("Kept components/ui/button.tsx: it was already there");
    expect(read(dir, "components/ui/button.tsx")).toBe("export function Button() {}\n");
    expect(json(dir, "components.json").installed.button).toBeUndefined();
    const named = run(dir, ["add", "button"]);
    expect(named.status).toBe(1);
    expect(named.out).toContain("Pass --overwrite to replace it.");
    expect(named.out).not.toContain("diff");
  });
});

describe("diff", () => {
  it("exits 0 when everything matches, 1 with your edits, and covers init's files", () => {
    const dir = project(NEXT);
    run(dir, ["init", "-y", "--no-install"]);
    run(dir, ["add", "button"]);
    expect(run(dir, ["diff"]).status).toBe(0);

    writeFileSync(join(dir, "styles/tokens.css"), `${read(dir, "styles/tokens.css")}/* mine */\n`);
    writeFileSync(join(dir, "components/ui/button.tsx"), read(dir, "components/ui/button.tsx").replace('data-slot="button"', 'data-slot="mine"'));
    const all = run(dir, ["diff"]);
    expect(all.status).toBe(1);
    expect(all.out).toContain("styles/tokens.css (your edits)");
    expect(all.out).toContain("components/ui/button.tsx (your edits)");
    expect(run(dir, ["diff", "init"]).out).toContain("+/* mine */");
    const button = run(dir, ["diff", "button"]).out;
    expect(button.indexOf('-    <button data-slot="button"')).toBeLessThan(button.indexOf('+    <button data-slot="mine"'));
  });

  it("tells a registry change from your edit by the hash it recorded", () => {
    const dir = project(NEXT);
    run(dir, ["init", "-y", "--no-install"]);
    run(dir, ["add", "card"]);
    // An older copy the CLI wrote and you never touched: its hash is the recorded one.
    const older = `${read(dir, "components/ui/card.tsx")}// older release\n`;
    writeFileSync(join(dir, "components/ui/card.tsx"), older);
    const config = json(dir, "components.json");
    config.installed.card.files["components/ui/card.tsx"] = sha256(older);
    writeFileSync(join(dir, "components.json"), JSON.stringify(config, null, 2));
    const res = run(dir, ["diff"]);
    expect(res.status).toBe(1);
    expect(res.out).toContain("components/ui/card.tsx (changed in the registry)");
    expect(run(dir, ["add", "card"]).out).toContain("Updated components/ui/card.tsx");
  });
});

describe("list", () => {
  it("lists every block in a Vue project, since each one ships for Vue", () => {
    const dir = project(VUE);
    run(dir, ["init", "-y", "--no-install"]);
    const list = run(dir, ["list"]).out;
    expect(list).toMatch(/^\s+login-01\b/m);
    expect(list).toMatch(/^\s+sidebar-07\b/m);
    expect(list).not.toMatch(/for Vue \(Vite\) yet/);
    expect(list).not.toContain("not for Vue");
  });
});

