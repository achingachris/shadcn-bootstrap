// Regenerates agents/IMPLEMENTATION_PLAN.md's component and block tables from registry/catalog.json,
// so the plan, the docs and the registry never disagree about status.
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { root } from "./lib.mjs";

const catalog = JSON.parse(await readFile(join(root, "registry/catalog.json"), "utf8"));
const template = await readFile(join(root, "agents/IMPLEMENTATION_PLAN.template.md"), "utf8");
const icon = (s) => (s === "built" ? "✅" : s === "in-progress" ? "🟡" : "⬜");

const table = (title, rows) => {
  const built = rows.filter((c) => c.status === "built").length;
  const head = `### ${title} (${rows.length}, ${built} built)\n\n| | Batch | Component | Bootstrap 6 base | Approach | Release |\n| --- | --- | --- | --- | --- | --- |`;
  const body = rows.map((c) => `| ${icon(c.status)} | ${c.batch ?? "–"} | ${c.title} | ${c.bootstrap} | ${c.approach} | ${c.release} |`);
  return [head, ...body].join("\n");
};
// shadcn/ui's components (and the project's own) by tier, then Bootstrap-only components.
const own = catalog.components.filter((c) => c.origin !== "bootstrap");
const fromBootstrap = catalog.components.filter((c) => c.origin === "bootstrap");
const tables = [
  ...Object.entries(catalog.tiers).map(([tier, label]) => table(`Tier ${tier}: ${label}`, own.filter((c) => String(c.tier) === tier))),
  ...(fromBootstrap.length ? [table("From Bootstrap: Bootstrap 6 components shadcn/ui has no counterpart for", fromBootstrap)] : []),
];

const blocks = catalog.blocks ?? [];
const blockTable = [
  "| Block | Category | Description | React | Vue | Angular | HTML | Release |",
  "| --- | --- | --- | --- | --- | --- | --- | --- |",
  ...blocks.map((b) => {
    const f = b.frameworks;
    return `| ${b.name}${b.featured ? " ★" : ""} | ${b.category} | ${b.title} | ${icon(f.react)} | ${icon(f.vue)} | ${icon(f.angular)} | ${icon(f.html)} | ${b.release} |`;
  }),
].join("\n");

await writeFile(
  join(root, "agents/IMPLEMENTATION_PLAN.md"),
  template.replace("%%COMPONENT_TABLES%%", tables.join("\n\n")).replace("%%BLOCK_TABLE%%", blockTable),
);
console.log("✓ agents/IMPLEMENTATION_PLAN.md");
