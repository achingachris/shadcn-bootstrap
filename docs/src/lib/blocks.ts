// Block data for the docs: catalog entries (registry/catalog.json `blocks`), manifests and
// sources (registry/blocks/<name>/). Blocks are page layouts built from the components.
import catalogJson from "../../../registry/catalog.json";

export type BlockFramework = "react" | "vue" | "angular" | "html";
export type BlockStatus = "built" | "in-progress" | "planned";

export interface BlockEntry {
  name: string;
  title: string;
  category: "dashboard" | "sidebar" | "app-shell" | "data" | "nav" | "headers" | "marketing" | "footer" | "auth"
    | "charts" | "forms" | "settings" | "ecommerce" | "finance" | "communication" | "ai" | "productivity" | "overlays" | "content" | "mobile" | "utility";
  featured?: boolean;
  release: string;
  frameworks: Record<BlockFramework, BlockStatus>;
}

export interface BlockFile {
  path: string;
  type: "page" | "component" | "file";
  framework: BlockFramework;
  target?: string;
}

export interface BlockManifest {
  name: string;
  type: "registry:block";
  title: string;
  description: string;
  categories: string[];
  registryDependencies: string[];
  dependencies: string[];
  /** chart: the gallery chart a chart block installs (area/default); previewWidth: a one-component block's preview width. */
  meta?: { iframeHeight?: string; shadcn?: string; chart?: string; previewWidth?: string };
  files: BlockFile[];
}

export interface Block extends BlockEntry {
  manifest: BlockManifest;
}

const entries = ((catalogJson as unknown as { blocks?: BlockEntry[] }).blocks ?? []) as BlockEntry[];
const manifestModules = import.meta.glob<BlockManifest>("../../../registry/blocks/*/*.json", { eager: true, import: "default" });
const sourceModules = import.meta.glob<string>("../../../registry/blocks/*/*/**/*", { eager: true, query: "?raw", import: "default" });

const manifests = new Map(Object.values(manifestModules).map((m) => [m.name, m]));

/** Block categories with a page at /docs/blocks/<category>/, in menu order. */
export const blockCategories = [
  { name: "dashboard", title: "Dashboard" },
  { name: "app-shell", title: "App Shell" },
  { name: "data", title: "Data Display" },
  { name: "sidebar", title: "Sidebar" },
  { name: "auth", title: "Auth" },
  { name: "nav", title: "Navigation" },
  { name: "headers", title: "Headers" },
  { name: "marketing", title: "Marketing" },
  { name: "footer", title: "Footer" },
  { name: "charts", title: "Charts" },
  { name: "forms", title: "Forms & Inputs" },
  { name: "settings", title: "Settings & Admin" },
  { name: "ecommerce", title: "E-commerce" },
  { name: "finance", title: "Finance & Payments" },
  { name: "communication", title: "Communication & Social" },
  { name: "ai", title: "AI Interfaces" },
  { name: "productivity", title: "Productivity & Dev Tools" },
  { name: "overlays", title: "Overlays & Feedback" },
  { name: "content", title: "Content & Media" },
  { name: "mobile", title: "Mobile" },
  { name: "utility", title: "Utility" },
] as const;

/** Every block that has a manifest (at least one framework built), in catalog order. */
export const blocks: Block[] = entries.flatMap((e) => {
  const manifest = manifests.get(e.name);
  return manifest ? [{ ...e, manifest }] : [];
});

/** Catalog entries still planned for React (shown as "coming soon"). */
export const plannedBlocks = entries.filter((e) => !manifests.has(e.name));

export const featuredBlocks = blocks.filter((b) => b.featured);
/**
 * The blocks of one category page. Chart blocks (chart-area-default …) are the charts of the
 * galleries on /docs/charts/<type>/, which show them with their install command: not here too.
 */
export const blocksIn = (category: string) => blocks.filter((b) => b.category === category && !b.manifest.meta?.chart);

/** Chart blocks, one per gallery chart, keyed <type>/<slug> (area/default). */
export const chartBlocks = new Map(blocks.flatMap((b) => (b.manifest.meta?.chart ? [[b.manifest.meta.chart, b] as const] : [])));
export const plannedIn = (category: string) => plannedBlocks.filter((b) => b.category === category);

/** Where a block file lands in a project: its target, or components/<file> for block parts. */
export const installPath = (f: BlockFile) => f.target ?? `components/${f.path.split("/").at(-1)}`;

/** A block's files for one framework, page first, with their source and install path. */
export function blockFiles(block: Block, framework: BlockFramework = "react") {
  const order = { page: 0, component: 1, file: 2 } as const;
  return block.manifest.files
    .filter((f) => f.framework === framework)
    .sort((a, b) => order[a.type] - order[b.type] || installPath(a).localeCompare(installPath(b)))
    .map((f) => ({
      ...f,
      install: installPath(f),
      lang: f.path.split(".").at(-1) ?? "tsx",
      source: sourceModules[`../../../registry/blocks/${block.name}/${f.path}`] ?? "",
    }));
}
