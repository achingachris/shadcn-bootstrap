// Forced colors (Windows contrast themes) drop fills and shadows. The selected or current item of each
// component still looks different: it takes the system's selection colors.
import { describe, expect } from "vitest";
import { test } from "../src/browser.mjs";
import { shard } from "../src/pages.mjs";

const BOTH = {
  tabs: [".tabs-list:not(.tabs-list-line) .nav-link.active", ".tabs-list-line .nav-link.active"],
  sidebar: [".sidebar-menu-button.active"],
  stepper: [".stepper-item.active:not(:has(+ .stepper-item.active)) > .stepper-indicator:not([data-state=complete] > *)"],
  "list-group": [".list-group-item-action.active"],
  scrollspy: [".scrollspy-link.active"],
  navbar: [".navbar-nav .nav-link.active"],
  pagination: ['.pagination [aria-current="page"]'],
  toggle: ['.toggle[aria-pressed="true"]'],
};
const pages = {
  ...Object.fromEntries([6, 5].flatMap((major) => Object.entries(BOTH).map(([name, selectors]) => [`${major}/${name}/${name}`, selectors]))),
  "6/nav-overflow/nav-overflow": [".nav-link.active"],
  "6/calendar/calendar": ["[data-vc-date-selected] [data-vc-date-btn]"],
  "5/tabs/tabs": [...BOTH.tabs, ".nav-tabs .nav-link.active", ".nav-pills .nav-link.active", ".nav-underline .nav-link.active"],
};

describe("selected items in forced colors", () => {
  test.for(shard(Object.entries(pages)))("%s", async ([name, selectors], { page }) => {
    await page.open(`/head/${name}?freeze`, { forcedColors: true });
    const result = await page.run((list) => {
      const colors = (el) => [getComputedStyle(el).backgroundColor, getComputedStyle(el).color];
      const probe = document.body.appendChild(document.createElement("div"));
      probe.style.cssText = "background-color: Highlight; color: HighlightText; forced-color-adjust: none";
      return {
        forced: matchMedia("(forced-colors: active)").matches,
        expected: colors(probe),
        found: Object.fromEntries(list.map((selector) => [selector, document.querySelector(selector) && colors(document.querySelector(selector))])),
      };
    }, selectors);
    expect(result.forced).toBe(true);
    expect(result.found).toEqual(Object.fromEntries(selectors.map((selector) => [selector, result.expected])));
  });
});
