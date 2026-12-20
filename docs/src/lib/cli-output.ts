// What the CLI prints (packages/cli/src), for <Terminal planned>. Keep it in step with the CLI.
import { catalog, getManifest, hasCss } from "./catalog";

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

function resolve(names: string[]): string[] {
  const resolved: string[] = [];
  const visit = (n: string) => {
    if (resolved.includes(n)) return;
    getManifest(n)?.registryDependencies.forEach(visit);
    resolved.push(n);
  };
  names.forEach(visit);
  return resolved;
}

/** Files `add` writes for one component in a given framework. */
export function addedFiles(name: string, framework: CliFramework): string[] {
  const files = getManifest(name)?.files ?? [];
  const sources = files
    .filter((f) => f.type === framework)
    .map((f) => {
      const file = f.path.split("/").at(-1)!;
      return framework === "vue" ? `${COMPONENT_DIR.vue}/${name}/${file}` : `${COMPONENT_DIR[framework]}/${file}`;
    });
  return hasCss(name) ? [...sources, `${CSS_DIR[framework]}/${name}.css`] : sources;
}

const LABEL: Record<CliFramework, string> = { react: "Next.js", vue: "Vue (Vite)", angular: "Angular", html: "Plain HTML" };

/** The lines `add` prints for each component's files: its CSS first, as the manifest lists it. */
function createdLines(names: string[], framework: CliFramework, requested: string[] = []): string[] {
  return names.flatMap((n) => {
    const files = addedFiles(n, framework);
    // Grid in plain HTML: nothing of its own to copy.
    if (!files.length) return requested.includes(n) ? [`  ${n} has nothing to copy for ${LABEL[framework]}: Bootstrap's own classes cover it.`] : [];
    const css = files.filter((f) => f.endsWith(".css"));
    return [...css, ...files.filter((f) => !f.endsWith(".css"))].map((f) => `✔ Created ${f}`);
  });
}

const importedLine = (names: string[], framework: CliFramework) => {
  const styled = names.filter(hasCss);
  return styled.length ? [`✔ Imported ${styled.map((n) => `${n}.css`).join(", ")} from ${CSS_DIR[framework]}/index.css`] : [];
};

export function addOutput(names: string[], framework: CliFramework = "react"): string {
  const resolved = resolve(names);
  const extra = resolved.filter((n) => !names.includes(n));
  return [
    `✔ Resolved ${names.join(", ")}${extra.length ? ` (+ ${extra.join(", ")})` : ""}`,
    ...createdLines(resolved, framework, names),
    ...importedLine(resolved, framework),
  ].join("\n");
}

/** What `list` prints, with its real column width; `rows` marks the names shown as installed. */
export function listOutput(version: string, rows: { components: [string, string?][]; blocks: [string, string?][] }): string {
  const blocks = (catalog as unknown as { blocks?: { name: string }[] }).blocks ?? [];
  const width = Math.max(...[...catalog.components, ...blocks].map((c) => c.name.length)) + 2;
  const row = ([name, note]: [string, string?]) => `  ${note ? "✔" : " "} ${name.padEnd(width)}${note ?? ""}`.trimEnd();
  return [`Components (shadcn-bootstrap ${version})`, ...rows.components.map(row), "    …", "", "Blocks", ...rows.blocks.map(row), "    …"].join("\n");
}

/** What `add <block>` prints: its components first, then the block's own files. */
export function addBlockOutput(
  block: { name: string; registryDependencies: string[]; dependencies: string[]; files: { type: string; framework: string; path: string; target?: string }[] },
  framework: CliFramework = "react",
): string {
  if (framework === "html") {
    // The page links Bootstrap and shadcn-bootstrap's whole bundle from the CDN: no component files to copy.
    const lines = [`✔ Resolved ${block.name}`];
    for (const f of block.files.filter((f) => f.framework === "html")) {
      lines.push(`✔ Created ${f.target ?? f.path.split("/").at(-1)}`);
    }
    return lines.join("\n");
  }
  const components = resolve(block.registryDependencies);
  const lines = [`✔ Resolved ${block.name} (+ ${components.join(", ")})`, ...createdLines(components, framework)];
  for (const f of block.files.filter((f) => f.framework === framework)) {
    lines.push(`✔ Created ${f.target ?? `components/${f.path.split("/").at(-1)}`}`);
  }
  lines.push(...importedLine(components, framework));
  if (block.dependencies.length) {
    lines.push("");
    lines.push(`$ npm install ${block.dependencies.join(" ")}`);
    lines.push(`✔ Installed ${block.dependencies.join(", ")}`);
  }
  return lines.join("\n");
}
