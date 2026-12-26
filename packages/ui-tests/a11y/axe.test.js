// axe-core on every component example (Bootstrap 6 and 5.3) and every HTML block that isn't a copy of a
// gallery chart, in light and dark:
// the page as it loads, at 1280px and on a phone, then each thing it can open. A trigger that opens nothing fails too, so an
// overlay can't drop out of the suite unseen.
import { describe, expect } from "vitest";
import { test } from "../src/browser.mjs";
import { componentPages, distinctBlockPages, shard } from "../src/pages.mjs";
import { unopened, violations } from "./exceptions.js";

const PHONE = { width: 375, height: 812 };
// dashboard-01 has 75 triggers and loads again for most of them: 150 s or more on a busy CI runner.
const PAGE_TIMEOUT = 360_000;
const pages = [...componentPages(), ...distinctBlockPages()];

/** Opens everything on the page and scans each state. Calls `report` for each axe result. */
async function scanPage(page, name, exceptions, report) {
  const url = `/head/${name}?freeze&axe`;
  const scan = async (state) => {
    const { found, used, errors } = await page.run((list) => window.uiTests.scan(list), exceptions);
    report(state, found, used, errors);
  };
  const pending = new Map(); // shape -> label, for triggers nothing has opened yet

  // Every page as it loads at both widths, then what it opens: at 375px, only what didn't at 1280px.
  for (const size of [undefined, PHONE]) {
    const at = size ? "375px" : "";
    await page.open(url, size);
    const triggers = await page.run(() => window.uiTests.triggers());
    if (!size) {
      for (const t of triggers) if (!t.disabled) pending.set(t.shape, t.label);
      for (const t of triggers) if (t.open) pending.delete(t.shape);
    }
    await scan(at);

    // Paths of triggers to use one after the other: a submenu needs its menu open first.
    const usable = (t) => !t.disabled && pending.has(t.shape);
    // Togglers first: a sidebar's tooltips only show once it is collapsed to icons.
    const first = triggers.filter((t) => t.visible && usable(t)).sort((a, b) => (b.kind === "toggler") - (a.kind === "toggler"));
    const paths = first.map((t) => [t]);
    let dirty = false;
    while (paths.length) {
      const path = paths.shift();
      const last = path.at(-1);
      if (!usable(last)) continue; // one with the same markup has been opened
      if (dirty) {
        await page.open(url, size);
        await page.run(() => window.uiTests.triggers());
      }
      dirty = true;
      let result;
      for (const step of path) result = await page.run((id) => window.uiTests.open(id), step.id);
      if (!result.opened) continue; // stays pending
      pending.delete(last.shape);
      await scan([at, ...path.map((t) => t.label)].filter(Boolean).join(" > "));
      // Depth first, from the state already on screen.
      paths.unshift(...result.inside.map((id) => triggers[id]).filter(usable).map((t) => [...path, t]));
    }
  }
  return [...pending.values()];
}

describe("axe", () => {
  test.for(shard(pages))("%s", { timeout: PAGE_TIMEOUT }, async (name, { page }) => {
    const exceptions = violations.filter((e) => e.pages.includes(name));
    const allowed = unopened.filter((e) => e.pages.includes(name));
    const needed = new Set();
    const results = new Map();
    const scriptErrors = new Set();
    const left = await scanPage(page, name, exceptions, (state, found, used, errors) => {
      for (const error of errors) scriptErrors.add(error);
      for (const index of used) needed.add(index);
      for (const { rule, target, mode, html, why, shape } of found) {
        // One problem per rule and kind of element: a chart's 12 points are 12 targets of the same bug.
        const key = `${rule}  ${shape}`;
        if (!results.has(key)) results.set(key, { rule, target, html, why, targets: new Set(), states: new Set() });
        results.get(key).targets.add(target);
        results.get(key).states.add([mode, state].filter(Boolean).join(" "));
      }
    });

    const problems = [...results.values()].map(({ rule, target, html, why, targets, states }) => {
      const and = (set) => (set.size > 1 ? ` and ${set.size - 1} more` : "");
      return `${rule}  ${target}${and(targets)}\n    ${why}\n    ${html}\n    in: ${[...states][0]}${and(states)}`;
    });
    for (const label of left.filter((l) => !allowed.some((e) => e.triggers.includes(l)))) problems.push(`never opened: ${label}`);
    exceptions.forEach((e, i) => needed.has(i) || problems.push(`stale exception, remove it from a11y/exceptions.js: ${e.rule} on ${e.selector}`));
    for (const e of allowed) {
      const opens = e.triggers.filter((label) => !left.includes(label));
      if (opens.length) problems.push(`stale exception, remove it from a11y/exceptions.js: ${opens.join(", ")} opens now, or is gone`);
    }
    // Often why something didn't open: an error while Bootstrap loads leaves the page without it.
    problems.unshift(...[...scriptErrors].map((error) => `script error: ${error}`));
    if (problems.length) throw new Error(`${problems.length} problem(s) on ${name}\n\n  ${problems.join("\n  ")}\n`);
  });

  test("exceptions name existing pages and say why", () => {
    for (const e of [...violations, ...unopened]) {
      expect(e.pages.filter((name) => !pages.includes(name)), "pages that don't exist").toEqual([]);
      expect(e.pages.length, "an exception needs its pages").toBeGreaterThan(0);
      expect(e.reason?.length, "an exception needs its reason").toBeGreaterThan(20);
    }
  });
});
