// Designed output of the planned CLI (phase 5), shown in <Terminal planned>.
import { getManifest, hasCss } from "./catalog";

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

export function addOutput(names: string[], framework: CliFramework = "react"): string {
  const resolved = resolve(names);
  const extra = resolved.filter((n) => !names.includes(n));
  const lines = [`✔ Resolved ${names.join(", ")}${extra.length ? ` (+ ${extra.join(", ")})` : ""}`];
  for (const n of resolved) for (const f of addedFiles(n, framework)) lines.push(`✔ Created ${f}`);
  lines.push("");
  const styled = resolved.filter(hasCss);
  if (!styled.length) {
    // Nothing but classes Bootstrap already ships (the grid).
    lines.pop();
    if (framework === "html") lines.push("Nothing to add: these are Bootstrap's own classes, already in bootstrap.css.");
  } else if (framework === "html") {
    lines.push(`Link ${styled.length === 1 ? "it" : "them"} after tokens.css and bridge.css:`);
    for (const n of styled) lines.push(`  <link rel="stylesheet" href="css/components/${n}.css">`);
  } else {
    lines.push(`This CSS reaches the page through ${CSS_DIR[framework]}/index.css. Import that file once in your entry file, as init printed.`);
  }
  return lines.join("\n");
}

/** Designed output of `add <block>`: its components first, then the block's own files. */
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
    lines.push("");
    lines.push("Open the page in a browser. It links Bootstrap and shadcn-bootstrap from the CDN, so it needs no other files.");
    return lines.join("\n");
  }
  const components = resolve(block.registryDependencies);
  const lines = [`✔ Resolved ${block.name} (+ ${components.join(", ")})`];
  for (const n of components) for (const f of addedFiles(n, framework)) lines.push(`✔ Created ${f}`);
  for (const f of block.files.filter((f) => f.framework === framework)) {
    lines.push(`✔ Created ${f.target ?? `components/${f.path.split("/").at(-1)}`}`);
  }
  lines.push("");
  if (block.dependencies.length) {
    lines.push("The block imports these packages. Install them with:");
    lines.push(`  npm install ${block.dependencies.join(" ")}`);
  } else {
    lines.push(`This CSS reaches the page through ${CSS_DIR[framework]}/index.css. Import that file once in your entry file, as init printed.`);
  }
  return lines.join("\n");
}
