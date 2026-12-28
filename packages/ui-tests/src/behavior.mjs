// Shared by the behavior tests: where each component is tested, and what the page says about focus.
import { beforeAll, describe, inject } from "vitest";
import { test } from "./browser.mjs";
import { shard } from "./pages.mjs";

/** The React components and the plain HTML markup, on both Bootstrap versions. */
const TARGETS = [
  { name: "React, Bootstrap 6", source: "react", major: 6 },
  { name: "React, Bootstrap 5.3", source: "react", major: 5 },
  { name: "HTML, Bootstrap 6", source: "html", major: 6 },
  { name: "HTML, Bootstrap 5.3", source: "html", major: 5 },
];

/**
 * Runs the tests on each target. `open(page, example)` loads one example with a button before and
 * after it, so there is somewhere for focus to escape to. `open(page, name, "fixture")` loads a React page of fixtures/.
 */
export function onEveryTarget(component, define, { majors = [6, 5], sources = ["react", "html"] } = {}) {
  const targets = shard(TARGETS.filter((t) => majors.includes(t.major) && sources.includes(t.source)), { name: component });
  // The server compiles a React app when it is first asked for, on every CPU for a few seconds. Ask
  // before any test of the file runs: a test that measures time would measure the compiler.
  beforeAll(() => Promise.all(targets.filter((t) => t.source === "react").map((t) => fetch(`${inject("server")}/react/${t.major}/`))));
  for (const target of targets) {
    describe(`${component}: ${target.name}`, () => {
      const open = async (page, example, from = component) => {
        const query = new URLSearchParams(target.source === "react" ? { c: from, e: example } : { example });
        await page.open(target.source === "react" ? `/react/${target.major}/?${query}` : `/head/${target.major}/${component}/${component}?${query}`);
        if (target.source === "react") await page.run(waitForReact);
        const errors = await page.run(() => window.pageErrors);
        if (errors.length) throw new Error(`Script errors while the page loads:\n  ${errors.join("\n  ")}`);
        await page.run(addHelpers);
      };
      define({ test, open, ...target });
    });
  }
}

/** Runs in the page: resolves once the example has rendered and its effects had time to run. */
async function waitForReact() {
  for (let i = 0; i < 200 && !("ready" in document.documentElement.dataset); i++) await new Promise((done) => setTimeout(done, 25));
  await new Promise((done) => setTimeout(done, 100));
}

/** Runs in the page. `t` is for the functions the tests run there. */
function addHelpers() {
  if (!document.querySelector("main *")) throw new Error("The example rendered nothing");
  const main = document.querySelector("main");
  for (const where of ["before", "after"]) {
    const button = Object.assign(document.createElement("button"), { type: "button", textContent: `outside ${where}` });
    button.dataset.outside = where;
    main[where](button);
  }
  const visible = (el) => Boolean(el?.checkVisibility({ visibilityProperty: true, opacityProperty: true }));
  const text = (el) => {
    const copy = el?.cloneNode(true);
    copy?.querySelectorAll("svg, .menu-shortcut").forEach((e) => e.remove());
    return copy?.textContent.trim().replace(/\s+/g, " ") ?? "";
  };
  const ids = (el, attribute) => (el.getAttribute(attribute) ?? "").split(/\s+/).filter(Boolean).map((id) => document.getElementById(id));
  window.t = {
    visible,
    text,
    ids,
    /** What has focus, or the option a combobox points at with aria-activedescendant. */
    active() {
      const el = document.activeElement;
      return (el.hasAttribute("aria-activedescendant") && document.getElementById(el.getAttribute("aria-activedescendant"))) || el;
    },
    describe: (el) => (!el || el === document.body || el === document.documentElement ? "page" : `${el.getAttribute("role") ?? el.localName} "${el.getAttribute("aria-label") ?? text(el).slice(0, 30)}"`),
    dialog: () => [...document.querySelectorAll("dialog[open], [role=dialog], [role=alertdialog]")].find(visible),
    menus: () => [...document.querySelectorAll("[role=menu]")].filter(visible),
  };
}

export const focused = (page) => page.run(() => t.describe(t.active()));
/** Focuses an element as the keyboard would, without a click. */
export const focus = (page, selector) =>
  page.run((s) => {
    const el = document.querySelector(s);
    if (!el) throw new Error(`Nothing matches ${s}`);
    el.focus({ focusVisible: true });
    if (document.activeElement !== el) throw new Error(`${s} can't take focus`);
  }, selector);
/** Long enough for something that shouldn't happen to happen. */
export const pause = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));
