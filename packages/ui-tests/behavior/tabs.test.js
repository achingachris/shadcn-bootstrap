// Tabs: arrow keys move the selection, and each tab and panel point at each other.
import { focus, onEveryTarget } from "../src/behavior.mjs";

const tabs = (page) =>
  page.run(() =>
    [...document.querySelectorAll("main [role=tab]")].map((tab) => {
      const [panel] = t.ids(tab, "aria-controls");
      return { name: t.text(tab), selected: tab.getAttribute("aria-selected"), tabIndex: tab.tabIndex, focused: tab === document.activeElement, panelVisible: t.visible(panel), linked: panel?.getAttribute("role") === "tabpanel" && t.ids(panel, "aria-labelledby")[0] === tab, disabled: tab.matches(":disabled, .disabled, [aria-disabled=true]") };
    }),
  );

onEveryTarget("tabs", ({ test, open }) => {
  /** Exactly one tab is selected, focused, in the tab order, and shows its panel. */
  const expectSelected = async (page, expect, index, how) => {
    await expect.poll(async () => (await tabs(page)).findIndex((tab) => tab.selected === "true" && tab.focused && tab.panelVisible), { message: how }).toBe(index);
    const all = await tabs(page);
    expect(all.filter((tab) => tab.selected === "true")).toHaveLength(1);
    expect(all.filter((tab) => tab.panelVisible)).toHaveLength(1);
    expect(all.filter((tab) => !tab.disabled).map((tab) => tab.tabIndex)).toEqual(all.filter((tab) => !tab.disabled).map((tab) => (tab.selected === "true" ? 0 : -1)));
  };

  test("each tab is linked to its panel both ways", async ({ page, expect }) => {
    await open(page, "Default");
    const all = await tabs(page);
    expect(all.length).toBeGreaterThan(1);
    expect(all.filter((tab) => !tab.linked)).toEqual([]);
  });

  test("ArrowRight, ArrowLeft, Home and End move the selection", async ({ page, expect }) => {
    await open(page, "Default");
    const last = (await tabs(page)).length - 1;
    await focus(page, "main [role=tab][aria-selected=true]");
    await page.press("ArrowRight");
    await expectSelected(page, expect, 1, "ArrowRight");
    await page.press("ArrowLeft");
    await expectSelected(page, expect, 0, "ArrowLeft");
    await page.press("End");
    await expectSelected(page, expect, last, "End");
    await page.press("Home");
    await expectSelected(page, expect, 0, "Home");
  });

  test("ArrowDown and ArrowUp move it in a vertical list", async ({ page, expect }) => {
    await open(page, "Vertical");
    expect(await page.run(() => document.querySelector("main [role=tablist]").getAttribute("aria-orientation"))).toBe("vertical");
    await focus(page, "main [role=tab][aria-selected=true]");
    await page.press("ArrowDown");
    await expectSelected(page, expect, 1, "ArrowDown");
    await page.press("ArrowUp");
    await expectSelected(page, expect, 0, "ArrowUp");
  });

  test("right to left, ArrowLeft is the next tab and ArrowRight the previous", async ({ page, expect }) => {
    await open(page, "Line"); // Three tabs: with two, both arrows reach the other one.
    await page.run(() => (document.documentElement.dir = "rtl"));
    const last = (await tabs(page)).length - 1;
    await focus(page, "main [role=tab][aria-selected=true]");
    await page.press("ArrowLeft");
    await expectSelected(page, expect, 1, "ArrowLeft");
    await page.press("ArrowRight");
    await expectSelected(page, expect, 0, "ArrowRight");
    await page.press("ArrowRight");
    await expectSelected(page, expect, last, "ArrowRight on the first tab");
    await page.press("Home");
    await expectSelected(page, expect, 0, "Home");
  });

  test("right to left, a vertical list keeps its keys", async ({ page, expect }) => {
    await open(page, "Vertical");
    await page.run(() => (document.documentElement.dir = "rtl"));
    await focus(page, "main [role=tab][aria-selected=true]");
    await page.press("ArrowDown");
    await expectSelected(page, expect, 1, "ArrowDown");
    await page.press("ArrowUp");
    await expectSelected(page, expect, 0, "ArrowUp");
    await page.press("ArrowRight");
    await expectSelected(page, expect, 1, "ArrowRight");
  });

  test("a disabled tab is skipped", async ({ page, expect }) => {
    await open(page, "Disabled");
    const all = await tabs(page);
    expect(all.some((tab) => tab.disabled)).toBe(true);
    await focus(page, "main [role=tab][aria-selected=true]");
    for (const _ of all) {
      await page.press("ArrowRight");
      const now = (await tabs(page)).filter((tab) => tab.focused || tab.selected === "true");
      expect(now.filter((tab) => tab.disabled)).toEqual([]);
    }
  });
});
