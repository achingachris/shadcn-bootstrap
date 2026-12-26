// A React block's own CSS is a module: its `.row` becomes a name no other rule knows. The HTML page
// has the same rules in a <style>, where `.row` is Bootstrap's grid row, on every element that has it.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import postcss from "postcss";
import { expect, test } from "vitest";
import { blockPages, readBlock, ROOT } from "../src/pages.mjs";

const classesIn = (selector) => [...selector.matchAll(/\.((?:\\.|[\w-])+)/g)].map(([, name]) => name.replace(/\\(.)/g, "$1"));
const read = (file) => readFileSync(join(ROOT, file), "utf8");

const taken = new Set();
for (const file of ["node_modules/bootstrap/dist/css/bootstrap.css", "dist/css/shadcn-bootstrap.css"]) {
  postcss.parse(read(file)).walkRules((rule) => classesIn(rule.selector).forEach((name) => taken.add(name)));
}

/** Selectors that restyle a framework class everywhere: `.row`, `.row > td`, but not `.my-table .row`. */
function collisions(css) {
  const found = [];
  postcss.parse(css).walkRules((rule) => {
    // `&:hover` and `&[data-x]` add to the parent rule, which is checked itself.
    if (rule.parent.type === "rule") return;
    for (const selector of rule.selectors) {
      const names = classesIn(selector);
      if (names.length && names.every((name) => taken.has(name))) found.push(selector);
    }
  });
  return found;
}

const pages = blockPages()
  .map((page) => ({ page, css: [...readBlock(ROOT, page.replace("blocks/", "")).matchAll(/<style>([\s\S]*?)<\/style>/g)].map(([, css]) => css).join("\n") }))
  .filter(({ css }) => css);

test("finds a framework class restyled on its own", () => {
  expect(collisions(".row { z-index: 0 } .card:hover, .my-list > .card { margin: 0 } @media print { .btn { color: red } }")).toEqual([".row", ".card:hover", ".btn"]);
});

test.for(pages)("$page names its own classes", ({ css }) => {
  expect(collisions(css)).toEqual([]);
});
