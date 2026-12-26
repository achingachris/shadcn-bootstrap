// The React side of the behavior tests: the examples as React code, on the component sources from
// registry/ in the layout the CLI installs them in (components/ui/, lib/utils.ts, `@/` at the root),
// compiled by Vite. The code is made from the HTML examples by the same converter the docs use for
// their React tabs, so the two sides test the same thing.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { build, runnerImport } from "vite";
import { ERRORS } from "./page-errors.mjs";
import { PACKAGE, readExample, ROOT, splitExamples } from "./pages.mjs";

/** Components with behavior tests. Every example of each is on the page, by title. */
export const COMPONENTS = ["dialog", "sheet", "drawer", "dropdown-menu", "context-menu", "menubar", "select", "combobox", "tabs", "toast", "tooltip", "hover-card", "carousel", "table", "input-otp"];

const load = async (path) => (await runnerImport(join(ROOT, path), { root: ROOT, configFile: false, logLevel: "error" })).module;

/** The scripts the docs tell plain HTML pages to add (Context Menu, Hover Card …), each once. */
export async function htmlHelpers(major) {
  const { htmlHelper } = await load("docs/src/lib/html-helpers.ts");
  const scripts = readdirSync(join(ROOT, "registry")).flatMap((name) => htmlHelper(name, major).split(/(?<=<\/script>)\n/));
  return [...new Set(scripts)].join("\n");
}

/** Installs the components for a Bootstrap major into `dir`, as the CLI would. */
function install(major, dir) {
  const from = major === 5 ? join(ROOT, "registry/_v5") : join(ROOT, "registry");
  mkdirSync(join(dir, "components/ui"), { recursive: true });
  mkdirSync(join(dir, "lib"), { recursive: true });
  cpSync(join(ROOT, "registry/_lib/utils.ts"), join(dir, "lib/utils.ts"));
  const installed = new Set();
  for (const entry of readdirSync(from, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("_") || entry.name === "blocks") continue;
    const manifest = JSON.parse(readFileSync(join(from, entry.name, `${entry.name}.json`), "utf8"));
    for (const file of manifest.files.filter((f) => f.type === "react")) {
      cpSync(join(file.shared ? join(ROOT, "registry") : from, entry.name, file.path), join(dir, "components/ui", file.path.split("/").at(-1)));
    }
    installed.add(entry.name);
  }
  return installed;
}

/** Builds the app for a Bootstrap major and returns the folder to serve at /react/<major>/. */
export async function buildReactApp(major) {
  const dir = join(PACKAGE, ".stage", `react-${major}`);
  rmSync(dir, { recursive: true, force: true });
  const installed = install(major, dir);
  const { toReact } = await load("docs/src/lib/frameworks.ts");
  const { usageFromV6 } = major === 5 ? await load("docs/src/lib/v5-usage.ts") : {};

  const routes = [];
  mkdirSync(join(dir, "examples"), { recursive: true });
  for (const name of COMPONENTS.filter((c) => installed.has(c))) {
    for (const { title, html } of splitExamples(readExample(ROOT, 6, name, name))) {
      const code = major === 5 ? usageFromV6(html) : toReact(html);
      if (!code) continue; // No 5.3 version of this example: a test that asks for it fails on its title.
      const file = `${name}-${title.toLowerCase().replace(/\W+/g, "-")}`;
      writeFileSync(join(dir, "examples", `${file}.tsx`), `${code.imports.join("\n")}\nexport default function Example() {\n  return <>${markupOf(code)}</>;\n}\n`);
      routes.push([`${name}/${title}`, file]);
    }
  }
  // Written by hand: what no example shows. One that uses a component without a 5.3 version is for Bootstrap 6 alone.
  for (const file of readdirSync(join(PACKAGE, "fixtures"))) {
    const uses = [...readFileSync(join(PACKAGE, "fixtures", file), "utf8").matchAll(/"@\/components\/ui\/([\w-]+)"/g)].map((m) => m[1]);
    if (!uses.every((name) => installed.has(name))) continue;
    cpSync(join(PACKAGE, "fixtures", file), join(dir, "examples", file));
    routes.push([`fixture/${file.replace(".tsx", "")}`, file.replace(".tsx", "")]);
  }
  writeFileSync(
    join(dir, "main.tsx"),
    `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "shadcn-bootstrap.css";
import "bootstrap";
${routes.map(([, file], i) => `import E${i} from "./examples/${file}";`).join("\n")}
const routes = { ${routes.map(([key], i) => `${JSON.stringify(key)}: E${i}`).join(", ")} };
const query = new URLSearchParams(location.search);
const key = query.get("c") + "/" + query.get("e");
const Example = routes[key];
if (!Example) throw new Error("No React example " + key);
// After the load event, like anything a React app shows later on: by then Bootstrap has set up the
// markup it found on the page, so the components can't count on that.
const render = () => setTimeout(() => {
  flushSync(() => createRoot(document.querySelector("main")).render(<StrictMode><Example /></StrictMode>));
  document.documentElement.dataset.ready = "";
}, 50);
document.readyState === "complete" ? render() : addEventListener("load", render);
`,
  );
  writeFileSync(
    join(dir, "index.html"),
    `<!doctype html><html lang="en" data-bs-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>React</title>${ERRORS}</head><body><main class="p-4"></main><script type="module" src="./main.tsx"></script></body></html>`,
  );

  // react and lucide-react come from the typecheck workspace, hoisted or not.
  const require = createRequire(join(ROOT, "typecheck/package.json"));
  const packageDir = (name) => dirname(require.resolve(`${name}/package.json`));
  await build({
    root: dir,
    base: `/react/${major}/`,
    configFile: false,
    logLevel: "error",
    resolve: {
      alias: [
        { find: /^@\//, replacement: `${dir}/` },
        { find: /^bootstrap(?=\/|$)/, replacement: join(ROOT, "node_modules", major === 5 ? "bootstrap5" : "bootstrap") },
        { find: "shadcn-bootstrap.css", replacement: join(ROOT, "dist/css", major === 5 ? "v5" : "", "shadcn-bootstrap.css") },
        ...["react", "react-dom", "lucide-react", "@popperjs/core"].map((name) => ({ find: new RegExp(`^${name}(?=/|$)`), replacement: packageDir(name) })),
      ],
    },
    // Development React: StrictMode mounts effects twice, which catches a listener or a Bootstrap
    // instance that isn't cleaned up.
    mode: "development",
    define: { "process.env.NODE_ENV": '"development"' },
    build: { outDir: "dist", emptyOutDir: true, minify: false, modulePreload: false, chunkSizeWarningLimit: 1e5, rolldownOptions: { onwarn: () => {} } },
  });
  return join(dir, "dist");
}

/** A snippet's markup without its imports (the Bootstrap 5.3 converter only rewrites `react`). */
const markupOf = (code) => (code.imports.length ? code.react.slice(code.react.indexOf("\n\n") + 2) : code.react);
