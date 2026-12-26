// What there is to test in a checkout, read from its built dist/registry.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../../..");
export const PACKAGE = join(ROOT, "packages/ui-tests");

const registry = (root, major) => join(root, "dist/registry", major === 5 ? "v5" : "");
const folders = (dir) => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort() : []);

/** Every `*.example.html`, as `6/select/select`, `6/chart/radar`, `5/card/card`. */
export function componentPages(root = ROOT, majors = [6, 5]) {
  const pages = majors.flatMap((major) =>
    folders(registry(root, major)).flatMap((name) =>
      readdirSync(join(registry(root, major), name))
        .filter((file) => file.endsWith(".example.html"))
        .map((file) => `${major}/${name}/${file.replace(".example.html", "")}`),
    ),
  );
  if (!pages.length) throw new Error(`No components in ${root}/dist/registry. Run \`npm run build\` first.`);
  return pages;
}

/** Every plain HTML block page, as `blocks/login-01`. */
export function blockPages(root = ROOT) {
  const dir = join(registry(root, 6), "blocks");
  const pages = folders(dir).filter((name) => existsSync(join(dir, name, "html", `${name}.html`))).map((name) => `blocks/${name}`);
  if (!pages.length) throw new Error(`No blocks in ${dir}. Run \`npm run build\` first.`);
  return pages;
}

export function readExample(root, major, name, file) {
  return readFileSync(join(registry(root, major), name, `${file}.example.html`), "utf8");
}

export function readBlock(root, name) {
  return readFileSync(join(registry(root, 6), "blocks", name, "html", `${name}.html`), "utf8");
}

/**
 * Block pages without the chart blocks that only repeat a gallery chart. `npm run build:charts` writes
 * both from the same markup, so testing `6/chart/<type>` tests them. A chart block that differs from its
 * gallery stays, and so does the first at each width, for the page around the chart.
 */
export function distinctBlockPages(root = ROOT) {
  const squeeze = (html) => html.replace(/\s+/g, "");
  const galleries = new Map();
  const widths = new Set();
  return blockPages(root).filter((page) => {
    const name = page.slice("blocks/".length);
    const { meta } = JSON.parse(readFileSync(join(registry(root, 6), "blocks", name, `${name}.json`), "utf8"));
    if (!meta?.chart) return true;
    const type = meta.chart.split("/")[0];
    if (!galleries.has(type)) galleries.set(type, squeeze(readExample(root, 6, "chart", type)));
    const chart = readBlock(root, name).match(/<div class="w-100"[^>]*>([\s\S]*)<\/div>\s*<\/main>/)?.[1];
    const repeats = chart && galleries.get(type).includes(squeeze(chart)) && widths.has(meta.previewWidth);
    widths.add(meta.previewWidth);
    return !repeats;
  });
}

/**
 * About how long axe takes on a page, in no unit: every trigger the test opens loads the page again.
 * dashboard-01, 460 KB with 75 triggers, takes as long as a hundred others.
 */
export function scanCost(page, root = ROOT) {
  const [first, name, file] = page.split("/");
  const html = first === "blocks" ? readBlock(root, name) : readExample(root, Number(first), name, file);
  return html.length * (2 + html.split("data-bs-toggle=").length - 1);
}

/**
 * This run's part of a list when `SHARD` is set: `SHARD=2/4` is the second of four. CI splits the suites so.
 * Each item goes to the part with the least to do, so give `cost` for items that differ a lot, costliest
 * first. Short lists take a `name` to start from, or the first parts would get them all.
 */
export function shard(list, { name = "", cost = () => 1 } = {}) {
  if (!process.env.SHARD) return list;
  const [, n, of] = process.env.SHARD.match(/^([1-9]\d*)\/([1-9]\d*)$/)?.map(Number) ?? [];
  if (!n || n > of) throw new Error(`SHARD is "${process.env.SHARD}", not something like 2/4`);
  const start = [...name].reduce((sum, c) => sum + c.charCodeAt(0), 0);
  const parts = Array.from({ length: of }, (_, i) => ({ n: ((start + i) % of) + 1, load: 0 }));
  return list.filter((item) => {
    const part = parts.reduce((least, p) => (p.load < least.load ? p : least));
    part.load += cost(item);
    return part.n === n;
  });
}

/** The sections of an example file, `<!-- example: Title -->` by title. */
export function splitExamples(html) {
  const parts = html.split(/<!-- example: (.*?) -->/);
  const sections = [];
  for (let i = 1; i < parts.length; i += 2) sections.push({ title: parts[i], html: parts[i + 1].trim() });
  return sections;
}
