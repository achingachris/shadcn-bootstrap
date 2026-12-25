// What the CLI prints (packages/cli/src), for <Terminal planned>. Keep it in step with the CLI.
import { blockPackages, installPath, type BlockManifest } from "./blocks";
import { getManifestV5 } from "./bootstrap5";
import { catalog, getManifest } from "./catalog";

export type CliFramework = "react" | "vue" | "angular" | "html";

const COMPONENT_DIR: Record<CliFramework, string> = {
  react: "components/ui",
  vue: "src/components/ui",
  angular: "src/app/ui",
  html: "",
};
const CSS_DIR: Record<CliFramework, string> = {
  react: "styles/components",
  vue: "src/styles/components",
  angular: "src/styles/components",
  html: "css/components",
};

/** The Bootstrap version of the project the command runs in. */
type Major = 5 | 6;
const manifestOf = (name: string, major: Major) => (major === 5 ? getManifestV5(name) : getManifest(name));
const hasCss = (name: string, major: Major) => Boolean(manifestOf(name, major)?.files.some((f) => f.type === "css"));

function resolve(names: string[], major: Major): string[] {
  const resolved: string[] = [];
  const visit = (n: string) => {
    if (resolved.includes(n)) return;
    manifestOf(n, major)?.registryDependencies.forEach(visit);
    resolved.push(n);
  };
  names.forEach(visit);
  return resolved;
}

/** Files `add` writes for one component in a given framework. */
export function addedFiles(name: string, framework: CliFramework, major: Major = 6): string[] {
  const files = manifestOf(name, major)?.files ?? [];
  const sources = files
    .filter((f) => f.type === framework)
    .map((f) => {
      const file = f.path.split("/").at(-1)!;
      return framework === "vue" ? `${COMPONENT_DIR.vue}/${name}/${file}` : `${COMPONENT_DIR[framework]}/${file}`;
    });
  return hasCss(name, major) ? [...sources, `${CSS_DIR[framework]}/${name}.css`] : sources;
}

const LABEL: Record<CliFramework, string> = { react: "Next.js", vue: "Vue (Vite)", angular: "Angular", html: "Plain HTML" };

/** The lines `add` prints for each component's files: its CSS first, as the manifest lists it. */
function createdLines(names: string[], framework: CliFramework, major: Major, requested: string[] = []): string[] {
  return names.flatMap((n) => {
    const files = addedFiles(n, framework, major);
    // Grid in plain HTML: nothing of its own to copy.
    if (!files.length) return requested.includes(n) ? [`  ${n} has nothing to copy for ${LABEL[framework]}: Bootstrap's own classes cover it.`] : [];
    const css = files.filter((f) => f.endsWith(".css"));
    return [...css, ...files.filter((f) => !f.endsWith(".css"))].map((f) => `✔ Created ${f}`);
  });
}

const importedLine = (names: string[], framework: CliFramework, major: Major) => {
  const styled = names.filter((n) => hasCss(n, major));
  return styled.length ? [`✔ Imported ${styled.map((n) => `${n}.css`).join(", ")} from ${CSS_DIR[framework]}/index.css`] : [];
};

export function addOutput(names: string[], framework: CliFramework = "react", major: Major = 6): string {
  const resolved = resolve(names, major);
  const extra = resolved.filter((n) => !names.includes(n));
  return [
    `✔ Resolved ${names.join(", ")}${extra.length ? ` (+ ${extra.join(", ")})` : ""}`,
    ...createdLines(resolved, framework, major, names),
    ...importedLine(resolved, framework, major),
  ].join("\n");
}

/** What `list` prints, with its real column width; `rows` marks the names shown as installed. */
export function listOutput(version: string, rows: { components: [string, string?][]; blocks: [string, string?][] }): string {
  const blocks = (catalog as unknown as { blocks?: { name: string }[] }).blocks ?? [];
  const width = Math.max(...[...catalog.components, ...blocks].map((c) => c.name.length)) + 2;
  const row = ([name, note]: [string, string?]) => `  ${note ? "✔" : " "} ${name.padEnd(width)}${note ?? ""}`.trimEnd();
  return [`Components (shadcn-bootstrap ${version})`, ...rows.components.map(row), "    …", "", "Blocks", ...rows.blocks.map(row), "    …"].join("\n");
}

/** What `add <block>` prints: its components first, then the block's own files, packages and a note on routing. */
export function addBlockOutput(block: BlockManifest, framework: CliFramework = "react"): string {
  const own = block.files.filter((f) => f.framework === framework);
  if (framework === "html") {
    // The page links Bootstrap and shadcn-bootstrap's whole bundle from the CDN: no component files to copy.
    return [`✔ Resolved ${block.name}`, ...own.map((f) => `✔ Created ${installPath(f)}`)].join("\n");
  }
  const components = resolve(block.registryDependencies, 6);
  const lines = [`✔ Resolved ${block.name} (+ ${components.join(", ")})`, ...createdLines(components, framework, 6)];
  lines.push(...own.map((f) => `✔ Created ${installPath(f)}`));
  lines.push(...importedLine(components, framework, 6));
  const packages = blockPackages(block, framework);
  if (packages.length) {
    lines.push("", `$ npm install ${packages.join(" ")}`, `✔ Installed ${packages.join(", ")}`);
  }
  if (framework === "vue") {
    lines.push("", "Block pages go in src/pages/ (Nuxt's layout). Add each to your vue-router routes, or let a file-based router such as unplugin-vue-router pick them up.");
  }
  const page = own.find((f) => f.type === "page");
  if (framework === "angular" && page) {
    // src/app/login/login-page.ts -> { path: "login", component: LoginPage } from "./login/login-page".
    const [folder, file] = installPath(page).replace(/\.ts$/, "").split("/").slice(-2);
    const component = file.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase());
    lines.push("", `Block pages are standalone components. Add each to your routes (app.routes.ts): { path: "${folder === "home" ? "" : folder}", component: ${component} }, imported from "./${folder}/${file}".`);
  }
  return lines.join("\n");
}
