// Highlighted code blocks kept between builds, one file per block, named by a hash of everything
// that decides its HTML. CI restores the folder from dev's last build (.github/workflows/ci.yml),
// so a build highlights only the blocks that changed.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, utimesSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { threadId } from "node:worker_threads";

/** @param {string} root The repository root. */
export const cacheDir = (root) => join(root, "node_modules/.cache/docs-highlight");

// The lockfile stands for the highlighter and everything it depends on.
let lockfile;

/**
 * The cached HTML for `props` (the highlighter's whole input), or `render()`'s, saved for next time.
 * @param {string} root
 * @param {Record<string, unknown>} props
 * @param {() => Promise<string>} render
 */
export async function cachedHighlight(root, props, render) {
  lockfile ??= createHash("sha256").update(readFileSync(join(root, "package-lock.json"))).digest("hex");
  const file = join(cacheDir(root), createHash("sha256").update(JSON.stringify([lockfile, props])).digest("hex"));
  try {
    const html = readFileSync(file, "utf8");
    const now = new Date();
    utimesSync(file, now, now); // still in use: see pruneHighlightCache()
    return html;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const html = await render();
  mkdirSync(cacheDir(root), { recursive: true });
  // Another worker may be writing the same block: only a finished file gets the final name.
  const partial = `${file}.${process.pid}-${threadId}`;
  writeFileSync(partial, html);
  renameSync(partial, file);
  return html;
}

/** Deletes the blocks a complete build that started at `since` (ms) didn't use. */
export function pruneHighlightCache(root, since) {
  let names = [];
  try {
    names = readdirSync(cacheDir(root));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  for (const name of names) {
    const file = join(cacheDir(root), name);
    if (statSync(file).mtimeMs < since) rmSync(file);
  }
}
