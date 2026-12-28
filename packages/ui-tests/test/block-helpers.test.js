// The HTML pages of some blocks carry a copy of a script from docs/src/lib, since a downloaded page
// has nothing else to load it from. A copy has to do what the docs' version does today.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { minifySync, transformWithOxc } from "vite";
import { expect, test } from "vitest";
import { blockPages, readBlock, ROOT } from "../src/pages.mjs";

/** The code alone: no types, comments or formatting, whichever way either copy is written. */
const normalize = async (file, code) => minifySync("helper.js", (await transformWithOxc(code, file)).code, { mangle: false }).code;

/** The `installXHelper` functions on a page, by name. */
function copiesOn(html) {
  const copies = [...html.matchAll(/^(\s*)\((function (install\w+Helper)\([\s\S]*?\n\1\})\)\(document\);/gm)];
  return new Map(copies.map(([, , source, name]) => [name, source]));
}

// installContextMenuHelper lives in context-menu-helper.ts.
const fileOf = (name) => `${name.replace(/^install/, "").replace(/(?<!^)[A-Z]/g, "-$&").toLowerCase()}.ts`;
const original = (name) => {
  const source = readFileSync(join(ROOT, "docs/src/lib", fileOf(name)), "utf8");
  return source.slice(source.indexOf(`export function ${name}`)).replace("export ", "");
};

const pages = blockPages().map((page) => [page, readBlock(ROOT, page.replace("blocks/", ""))]);
const copies = pages.flatMap(([page, html]) => [...copiesOn(html)].map(([name, source]) => ({ page, name, source })));

test("every helper on a block page is found", () => {
  const mentioned = pages.flatMap(([page, html]) => [...html.matchAll(/function (install\w+Helper)\b/g)].map(([, name]) => `${page} ${name}`));
  expect(copies.map(({ page, name }) => `${page} ${name}`)).toEqual(mentioned);
  expect(mentioned).toEqual(expect.arrayContaining(["blocks/form-24 installComboboxHelper", "blocks/overlay-11 installContextMenuHelper"]));
});

test.for(copies)("$page has the current $name", async ({ name, source }) => {
  expect(await normalize("copy.js", `(${source})(document)`)).toBe(await normalize("original.ts", `(${original(name)})(document)`));
});

test("every page with a menu has the menu focus helper", () => {
  // Context Menu's own script does the same for the menus its hidden button opens.
  const hasMenu = (html) => [...html.matchAll(/<\w+\b[^>]*\sdata-bs-toggle="menu"[^>]*>/g)].some(([tag]) => !tag.includes("context-menu-anchor"));
  const withMenu = pages.filter(([, html]) => hasMenu(html)).map(([page]) => page);
  expect(withMenu).toContain("blocks/sidebar-07");
  expect(withMenu.filter((page) => !copies.some((copy) => copy.page === page && copy.name === "installMenuFocusHelper"))).toEqual([]);
});
