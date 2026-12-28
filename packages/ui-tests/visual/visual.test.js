// Screenshots of the same page from two builds, the base's and this checkout's, taken one after the
// other in the same Firefox and compared pixel by pixel: no stored baselines, so fonts and machine
// make no difference. Every component on both Bootstrap versions (light, dark, right to left, 375px,
// and each overlay open), and the blocks in blocks.js. run.mjs prepares the base build.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import pixelmatch from "pixelmatch";
import sharp from "sharp";
import { afterAll, describe, inject } from "vitest";
import { test } from "../src/browser.mjs";
import { blockPages, componentPages, shard } from "../src/pages.mjs";
import { BLOCKS } from "./blocks.js";
import { writeReport } from "./report.mjs";

const roots = inject("roots");
const REPORT = join(import.meta.dirname, "../.visual/report");
rmSync(REPORT, { recursive: true, force: true });
mkdirSync(join(REPORT, "images"), { recursive: true });

const pagesOf = (root) => new Set([...componentPages(root), ...blockPages(root)]);
const inHead = pagesOf(roots.head);
const inBase = pagesOf(roots.base);
const missing = BLOCKS.filter((name) => !inHead.has(`blocks/${name}`));
if (missing.length) throw new Error(`visual/blocks.js names blocks that don't exist: ${missing.join(", ")}`);
const wanted = (name) => !name.startsWith("blocks/") || BLOCKS.includes(name.slice("blocks/".length));
const pages = [...new Set([...inHead, ...inBase])].filter(wanted);

const PHONE = { width: 375, height: 812 };
const shots = [];
afterAll(() => writeReport(REPORT, shots, { base: inject("baseName") }));

/** Every picture of a page in one build, by name. */
async function capture(page, root, name) {
  const pictures = new Map();
  const url = (query = "", theme = "light") => `/${root}/${name}?freeze&theme=${theme}${query}`;
  await page.open(url("&axe"));
  const triggers = await page.run(() => window.uiTests.triggers());
  pictures.set("light", await page.screenshot());
  // Loaded again rather than switched: images only the dark theme has are still decoding after a switch.
  await page.open(url("", "dark"));
  pictures.set("dark", await page.screenshot());
  await page.open(url("&dir=rtl"));
  pictures.set("rtl", await page.screenshot());

  const seen = new Set();
  for (const trigger of triggers) {
    if (!trigger.visible || trigger.disabled || trigger.open || seen.has(trigger.shape)) continue;
    seen.add(trigger.shape);
    await page.open(url("&axe"));
    await page.run(() => window.uiTests.triggers());
    await page.run((id) => window.uiTests.open(id), trigger.id);
    // The viewport: an open overlay sits over it, not over the whole page.
    let label = `open ${trigger.label}`;
    for (let n = 2; pictures.has(label); n++) label = `open ${trigger.label} (${n})`;
    pictures.set(label, await page.screenshot({ full: false }));
  }
  await page.open(url(), PHONE);
  pictures.set("375px", await page.screenshot());
  return pictures;
}

const pixels = async (png, width, height) => {
  const image = sharp(png).ensureAlpha();
  const meta = await image.metadata();
  return image.extend({ right: width - meta.width, bottom: height - meta.height, background: "#ff00ff" }).raw().toBuffer();
};

/** Compares two PNGs. Returns how many pixels differ, and a picture of where. */
async function compare(expected, actual) {
  if (expected.equals(actual)) return { count: 0 };
  const sizes = await Promise.all([sharp(expected).metadata(), sharp(actual).metadata()]);
  const width = Math.max(...sizes.map((s) => s.width));
  const height = Math.max(...sizes.map((s) => s.height));
  const diff = Buffer.alloc(width * height * 4);
  const count = pixelmatch(await pixels(expected, width, height), await pixels(actual, width, height), diff, width, height, { threshold: 0.02, includeAA: true });
  const png = () => sharp(diff, { raw: { width, height, channels: 4 } }).png().toBuffer();
  return { count, share: count / (width * height), png: count ? await png() : undefined };
}

describe("visual", () => {
  test.for(shard(pages))("%s", async (name, { page }) => {
    const before = inBase.has(name) ? await capture(page, "base", name) : new Map();
    const after = inHead.has(name) ? await capture(page, "head", name) : new Map();
    const changed = [];
    for (const mode of new Set([...after.keys(), ...before.keys()])) {
      const expected = before.get(mode);
      const actual = after.get(mode);
      const status = !expected ? "new" : !actual ? "removed" : null;
      const result = status ? { count: 0 } : await compare(expected, actual);
      const shot = { page: name, mode, status: status ?? (result.count ? "changed" : "same"), pixels: result.count, share: result.share ?? 0, images: {} };
      if (shot.status !== "same") {
        const file = `${name}-${mode}`.replace(/[^\w.-]+/g, "-").slice(0, 120);
        for (const [kind, png] of Object.entries({ expected, actual, diff: result.png })) {
          if (!png) continue;
          shot.images[kind] = `images/${file}-${kind}.png`;
          writeFileSync(join(REPORT, shot.images[kind]), png);
        }
      }
      shots.push(shot);
      if (shot.status === "changed") changed.push(`${mode}: ${result.count} pixels (${(100 * result.share).toFixed(2)}%)`);
    }
    // New and removed pages and overlays have nothing to compare with: the report shows them, the run passes.
    if (changed.length) throw new Error(`${name} looks different\n\n  ${changed.join("\n  ")}\n\nSee ${join(REPORT, "index.html")}\n`);
  });
});
