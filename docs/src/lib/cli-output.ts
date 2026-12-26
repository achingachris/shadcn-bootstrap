// What the CLI prints (packages/cli/src), for <Terminal planned>. Keep it in step with the CLI.
import { blockPackages, installPath, type BlockManifest } from "./blocks";
import { getManifestV5 } from "./bootstrap5";
import { UPDATE_VERSION, V5_VERSION, bootstrap5 } from "./build-info";
import { catalog, getManifest, type Manifest } from "./catalog";
import djangoForms from "../../../registry/_django/django-forms.json";

export type CliFramework = "react" | "html" | "django";

const COMPONENT_DIR: Record<CliFramework, string> = {
  react: "components/ui",
  html: "",
  django: "templates/ui",
};
const CSS_DIR: Record<CliFramework, string> = {
  react: "styles/components",
  html: "css/components",
  django: "static/css/components",
};

/** The Bootstrap version of the project the command runs in. */
type Major = 5 | 6;
const manifestOf = (name: string, major: Major) => {
  if (major === 5) return getManifestV5(name);
  // Django only, so it isn't in the catalog.
  return name === djangoForms.name ? (djangoForms as unknown as Manifest) : getManifest(name);
};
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
    .map((f) => f.path.split("/").at(-1)!)
    // A Python module goes next to manage.py.
    .map((file) => (file.endsWith(".py") ? file : `${COMPONENT_DIR[framework]}/${file}`));
  return hasCss(name, major) ? [...sources, `${CSS_DIR[framework]}/${name}.css`] : sources;
}

const LABEL: Record<CliFramework, string> = { react: "Next.js", html: "Plain HTML", django: "Django" };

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
    ...(framework === "django" ? djangoNotes(resolved, major) : []),
  ].join("\n");
}

/** What `add` says after it copied Django's templates. */
function djangoNotes(names: string[], major: Major): string[] {
  const notes = [];
  if (names.some((n) => addedFiles(n, "django", major).some((f) => f.startsWith("templates/")))) {
    notes.push(`Django finds these templates when DIRS in settings.py's TEMPLATES has BASE_DIR / "templates".`);
  }
  if (names.includes(djangoForms.name)) {
    notes.push("In a form: from bootstrap_forms import BootstrapFormMixin, then class ContactForm(BootstrapFormMixin, forms.Form).");
  }
  return notes.length ? ["", ...notes] : [];
}

/** What `list` prints, with its real column width; `rows` marks the names shown as installed. */
export function listOutput(version: string, rows: { components: [string, string?][]; blocks: [string, string?][] }): string {
  const blocks = (catalog as unknown as { blocks?: { name: string }[] }).blocks ?? [];
  const width = Math.max(...[...catalog.components, ...blocks].map((c) => c.name.length)) + 2;
  const row = ([name, note]: [string, string?]) => `  ${note ? "✔" : " "} ${name.padEnd(width)}${note ?? ""}`.trimEnd();
  return [`Components (shadcn-bootstrap ${version})`, ...rows.components.map(row), "    …", "", "Blocks", ...rows.blocks.map(row), "    …"].join("\n");
}

/** What `add <block>` prints: its components first, then the block's own files, and packages. */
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
  return lines.join("\n");
}

// --- Update your copies -------------------------------------------------------

const updateRegistry = `https://cdn.jsdelivr.net/npm/shadcn-bootstrap@${UPDATE_VERSION}/dist/registry`;
const diffHint = `Run "npx shadcn-bootstrap diff <name>" for the changes.`;

/** Moves a project to UPDATE_VERSION. Any command prints it in a project on an older release. */
export const updateCommand = `npx shadcn-bootstrap@${UPDATE_VERSION} init --registry ${updateRegistry}`;

/** What the commands of an update print, in a plain HTML project with button and an edited card. */
export const updateOutput = (major: Major = 6) => ({
  check: [
    `! This project reads shadcn-bootstrap ${V5_VERSION}, the release in its settings. This is ${UPDATE_VERSION}. To move it here:`,
    `    ${updateCommand}`,
    "card",
    "  css/components/card.css (your edits)",
    "",
    diffHint,
  ].join("\n"),
  move: [
    "✔ Framework: Plain HTML",
    ...(major === 5 ? [`✔ Bootstrap: ${bootstrap5.version}`] : []),
    "✔ Updated css/tokens.css",
    "✔ Updated css/bridge.css",
    "✔ Updated components.json",
    "",
    "Next: npx shadcn-bootstrap diff lists the components that changed, and add <name> updates one.",
  ].join("\n"),
  changed: [
    "button",
    "  css/components/button.css (changed in the registry)",
    "card",
    "  css/components/card.css (your edits, and changed in the registry)",
    "",
    diffHint,
  ].join("\n"),
  add: ["✔ Resolved button", "✔ Updated css/components/button.css"].join("\n"),
});
