// axe-core on every component example (Bootstrap 6 and 5.3) and every HTML block that isn't a copy of a
// gallery chart, in light and dark:
// the page as it loads, at 1280px and on a phone, then each thing it can open. A trigger that opens nothing fails too, so an
// overlay can't drop out of the suite unseen.
import { describe, expect } from "vitest";
import { test } from "../src/browser.mjs";
import { componentPages, distinctBlockPages, scanCost, shard } from "../src/pages.mjs";
import { unopened, violations } from "./exceptions.js";

const PHONE = { width: 375, height: 812 };
// dashboard-01 has 75 triggers and loads again for most of them: 150 s or more on a busy CI runner when no
// other Firefox is free to help.
const PAGE_TIMEOUT = 360_000;
const cost = new Map([...componentPages(), ...distinctBlockPages()].map((name) => [name, scanCost(name)]));
// The slowest pages first: they start while there is other work to fill the wait.
const pages = [...cost.keys()].sort((a, b) => cost.get(b) - cost.get(a));

/**
 * Opens everything on the page and scans each state. Calls `report` for each axe result. Each trigger
 * starts from the page as it loads, so Firefoxes that have nothing else to do take some of them (`borrow`).
 */
async function scanPage(page, borrow, name, exceptions, report) {
  const url = `/head/${name}?freeze&axe`;
  const scan = async (on, state) => {
    const { found, used, errors } = await on.run((list) => window.uiTests.scan(list), exceptions);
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
    await scan(page, at);

    // Paths of triggers to use one after the other: a submenu needs its menu open first.
    const usable = (t) => !t.disabled && pending.has(t.shape);
    // Togglers first: a sidebar's tooltips only show once it is collapsed to icons.
    const first = triggers.filter((t) => t.visible && usable(t)).sort((a, b) => (b.kind === "toggler") - (a.kind === "toggler"));
    const paths = first.map((t) => [t]);
    const trying = new Map(); // shape -> the promise of the Firefox that is on it

    const follow = async (on, path, fresh) => {
      if (!fresh) {
        await on.open(url, size);
        await on.run(() => window.uiTests.triggers());
      }
      let result;
      for (const step of path) result = await on.run((id) => window.uiTests.open(id), step.id);
      if (!result.opened) return; // stays pending
      pending.delete(path.at(-1).shape);
      await scan(on, [at, ...path.map((t) => t.label)].filter(Boolean).join(" > "));
      // Depth first, before what is left of the page's own triggers.
      paths.unshift(...result.inside.map((id) => triggers[id]).filter(usable).map((t) => [...path, t]));
    };
    /** Takes paths until none is left, or `wanted()`. */
    const work = async (on, { fresh = false, wanted = () => false, help = () => {} } = {}) => {
      while (!wanted()) {
        // One with the same markup has been opened: done. One is being tried: wait, it may not open.
        for (let i = paths.length; i--; ) if (!usable(paths[i].at(-1))) paths.splice(i, 1);
        const next = paths.findIndex((path) => !trying.has(path.at(-1).shape));
        if (next < 0) {
          if (!trying.size) return;
          await Promise.race(trying.values());
          continue;
        }
        const [path] = paths.splice(next, 1);
        const { shape } = path.at(-1);
        const done = follow(on, path, fresh).finally(() => trying.delete(shape));
        trying.set(shape, done);
        fresh = false;
        if (paths.length) help();
        await done;
      }
    };
    const helpers = [];
    const help = () => {
      const helper = borrow((other, wanted) => work(other, { wanted }));
      if (!helper) return;
      helper.catch(() => {}); // Promise.all below reports it
      helpers.push(helper);
    };
    const own = await work(page, { fresh: true, help }).then(() => null, (error) => ({ error }));
    await Promise.all(helpers);
    if (own) throw own.error;
  }
  return [...pending.values()];
}

describe("axe", () => {
  test.for(shard(pages, { cost: (name) => cost.get(name) }))("%s", { timeout: PAGE_TIMEOUT }, async (name, { page, borrow }) => {
    const exceptions = violations.filter((e) => e.pages.includes(name));
    const allowed = unopened.filter((e) => e.pages.includes(name));
    const needed = new Set();
    const results = new Map();
    const scriptErrors = new Set();
    const left = await scanPage(page, borrow, name, exceptions, (state, found, used, errors) => {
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
