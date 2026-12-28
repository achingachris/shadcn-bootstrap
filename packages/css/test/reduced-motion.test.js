// The docs promise that our transitions and animations stop under prefers-reduced-motion. Each rule
// has to run only under "no-preference", or be switched off for the same selector under "reduce".
import { readFileSync } from "node:fs";
import { join } from "node:path";
import postcss from "postcss";
import { expect, test } from "vitest";

const css = join(import.meta.dirname, "../../../dist/css");

// Handled another way.
const EXCEPTIONS = [
  /^\.hover-card\b.* > \.hover-card-content$/, // --_fade is 0s: the delays stay, the motion goes.
  /^\.form-range\b/, // Draws the slider's fill from its position (a view timeline); nothing moves by itself.
  /^\.spinner-/, // Turns more slowly, as Bootstrap's do.
];

test.each(["shadcn-bootstrap.css", "v5/shadcn-bootstrap.css"])("%s: motion stops under prefers-reduced-motion", (file) => {
  const name = (selector) => selector.replace(/\s+/g, " ");
  const moving = [];
  const stopped = new Set();
  postcss.parse(readFileSync(join(css, file), "utf8")).walkDecls(/^(transition|animation)$/, (decl) => {
    const media = [];
    for (let at = decl.parent; at; at = at.parent) if (at.name === "media") media.push(at.params);
    const preference = media.join().match(/prefers-reduced-motion: ([\w-]+)/)?.[1];
    if (preference === "reduce") decl.parent.selectors.forEach((selector) => stopped.add(name(selector)));
    else if (!preference && decl.value !== "none") moving.push(...decl.parent.selectors.map(name));
  });
  expect(moving.length).toBeGreaterThan(0);
  expect(moving.filter((selector) => !stopped.has(selector) && !EXCEPTIONS.some((known) => known.test(selector)))).toEqual([]);
});
