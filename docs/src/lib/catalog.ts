// Component data for the docs: the catalog (shadcn/ui's 66 components, Bootstrap 6 components
// shadcn/ui has no counterpart for, and Footer) plus manifests/examples for built ones.
import catalogJson from "../../../registry/catalog.json";

export interface CatalogEntry {
  name: string;
  title: string;
  /** Absent means shadcn/ui. */
  origin?: "shadcn" | "bootstrap" | "project";
  /** Where the docs list it: Components (default) or UI Blocks (`blocks`), for a page section. */
  section?: "components" | "blocks";
  tier: 1 | 2 | 3 | 4;
  batch: number | null;
  status: "built" | "in-progress" | "planned";
  release: string;
  bootstrap: string;
  approach: string;
}

export interface Manifest {
  name: string;
  title: string;
  description: string;
  tier: number;
  bootstrap: { classes: string[]; js?: boolean };
  files: { path: string; type: "css" | "example" | "react" | "vue" | "angular"; shared?: boolean }[];
  registryDependencies: string[];
  cssVars: string[];
  variants?: { name: string; classes: string }[];
  /** Short notes for the docs page, as inline HTML. */
  notes?: string[];
}

export interface ExampleSection {
  title: string;
  slug: string;
  code: string;
}

export const catalog = catalogJson as unknown as { tiers: Record<string, string>; source: string; components: CatalogEntry[] };

const manifestModules = import.meta.glob<Manifest>(["../../../registry/*/*.json", "!../../../registry/_v5/**"], { eager: true, import: "default" });
const exampleModules = import.meta.glob<string>("../../../registry/*/*.example.html", { eager: true, query: "?raw", import: "default" });

const byFolder = <T,>(mods: Record<string, T>) =>
  new Map(Object.entries(mods).map(([path, mod]) => [path.split("/").at(-2)!, mod]));

/** [folder, file name without ".example.html"] of an example module's path. */
const exampleKey = (path: string) => [path.split("/").at(-2)!, path.split("/").at(-1)!.replace(".example.html", "")];

const manifests = byFolder(manifestModules);
// A component's own examples are <name>/<name>.example.html. The chart folder also holds
// one gallery per chart type (chart/area.example.html), read by getChartExamples().
const examples = byFolder(Object.fromEntries(Object.entries(exampleModules).filter(([path]) => exampleKey(path)[0] === exampleKey(path)[1])));
const chartExamples = new Map(
  Object.entries(exampleModules)
    .filter(([path]) => exampleKey(path)[0] === "chart" && exampleKey(path)[1] !== "chart")
    .map(([path, mod]) => [exampleKey(path)[1], mod]),
);

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function getManifest(name: string): Manifest | undefined {
  return manifests.get(name);
}

/** A component's examples (its example.html file, split on `<!-- example: Title -->` markers). */
export function getExamples(name: string): ExampleSection[] {
  return splitExamples(examples.get(name), PAGE_SECTION_IDS);
}

/** Chart types with a gallery page (/docs/charts/<type>/), e.g. "area". */
export const chartTypes = [...chartExamples.keys()].sort();

/** A gallery's name: "Area Charts", and "Tooltips" for the tooltip gallery. */
export function chartTitle(type: string): string {
  const name = `${type[0].toUpperCase()}${type.slice(1)}`;
  return type === "tooltip" ? `${name}s` : `${name} Charts`;
}

/** What each gallery page opens with. */
export const chartLeads: Record<string, string> = {
  area: "Area charts drawn in CSS: linear, smooth and stepped, stacked, expanded, with gradients, legends and axes.",
  bar: "Bar charts drawn in CSS: vertical and horizontal, grouped and stacked, with labels, negative values and an active bar.",
  line: "Line charts drawn in CSS: linear, smooth and stepped, with dots, custom dots, colors and labels.",
  pie: "Pie and donut charts drawn in CSS: separators, labels, legends, stacked rings, text in the middle and an active sector.",
  radar: "Radar charts drawn in CSS: polygon and circle grids, filled or bare, dots, outlines, legends and a radius axis.",
  radial: "Radial charts drawn in CSS: rings with tracks, labels, a grid, text in the middle, and stacked rings.",
  tooltip: "Chart tooltips: dot, line and dashed indicators or none, custom labels and formatters, icons and totals.",
};

/** The charts of one type: registry/chart/<type>.example.html, one chart per section. */
export function getChartExamples(type: string): ExampleSection[] {
  return splitExamples(chartExamples.get(type));
}

/** Splits an example.html file on `<!-- example: Title -->` markers. */
export function splitExamples(raw: string | undefined, reserved: string[] = []): ExampleSection[] {
  if (!raw) return [];
  const parts = raw.split(/<!--\s*example:\s*(.+?)\s*-->/);
  const sections: ExampleSection[] = [];
  const taken = new Set(reserved);
  for (let i = 1; i < parts.length; i += 2) {
    // An example titled like a page section ("Variants") would duplicate that section's id.
    let slug = slugify(parts[i]);
    while (taken.has(slug)) slug = `${slug}-example`;
    taken.add(slug);
    sections.push({ title: parts[i], slug, code: parts[i + 1].trim() });
  }
  return sections;
}

/** Ids of the fixed sections on every component page (see pages/docs/components/[slug].astro). */
export const PAGE_SECTION_IDS = ["installation", "variants", "examples", "notes", "source", "css", "css-variables"];

export const components = [...catalog.components].sort((a, b) => a.title.localeCompare(b.title));
export const builtComponents = components.filter((c) => c.status === "built");

/** Layout components (Grid) only map props to Bootstrap's classes and ship no CSS file. */
export const hasCss = (name: string) => Boolean(getManifest(name)?.files.some((f) => f.type === "css"));

/** A component the docs list under UI Blocks (a page section such as Footer), not Components. */
export const isBlockPart = (c: CatalogEntry) => c.section === "blocks";
/** The components of the Components menu and index. */
export const menuComponents = components.filter((c) => !isBlockPart(c));
/** The components of the UI Blocks menu. */
export const blockParts = components.filter(isBlockPart);
/** A component's docs page: /docs/components/<name>/, or /docs/blocks/<name>/ for a block part. */
export const componentHref = (c: CatalogEntry) => `/docs/${isBlockPart(c) ? "blocks" : "components"}/${c.name}/`;

/** a <= b for plain x.y.z versions ("1.x" and the like never count as reached). */
export function versionAtMost(a: string, b: string): boolean {
  const pa = a.split(".").map(Number), pb = b.split(".").map(Number);
  if (pa.length !== 3 || pa.some(Number.isNaN)) return false;
  for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] < pb[i];
  return true;
}

/** Built and in a published release (its catalog `release` is at most the package version). */
export const isReleased = (c: CatalogEntry, version: string) => c.status === "built" && versionAtMost(c.release, version);
