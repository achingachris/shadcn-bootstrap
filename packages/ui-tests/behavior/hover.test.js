// Tooltip and Hover Card: what shows on hover or focus can be dismissed with Escape without moving
// the pointer or focus (WCAG 1.4.13), and stays while the pointer is on it.
import { focus, onEveryTarget, pause } from "../src/behavior.mjs";

const COMPONENTS = {
  tooltip: { trigger: "main [data-bs-toggle=tooltip]", content: ".tooltip" },
  "hover-card": { trigger: "main .hover-card-trigger", content: "main .hover-card-content" },
};

for (const [component, { trigger, content }] of Object.entries(COMPONENTS)) {
  onEveryTarget(component, ({ test, open }) => {
    const shown = (page) => page.run((s) => [...document.querySelectorAll(s)].some(t.visible), content);

    test("shows on focus, Escape hides it and focus stays", async ({ page, expect }) => {
      await open(page, "Default");
      expect(await shown(page)).toBe(false);
      await focus(page, "[data-outside=before]");
      await page.press("Tab");
      await expect.poll(() => shown(page), { message: "focus shows it", timeout: 3000 }).toBe(true);
      await page.press("Escape");
      await expect.poll(() => shown(page), { message: "Escape hides it", timeout: 2000 }).toBe(false);
      expect(await page.run((s) => document.activeElement === document.querySelector(s), trigger), "focus stays on the trigger").toBe(true);
    });

    test("shows on hover, Escape hides it, coming back shows it again", async ({ page, expect }) => {
      await open(page, "Default");
      await page.pointer("[data-outside=before]");
      await page.pointer(trigger);
      await expect.poll(() => shown(page), { message: "hover shows it", timeout: 3000 }).toBe(true);
      await page.press("Escape");
      await expect.poll(() => shown(page), { message: "Escape hides it", timeout: 2000 }).toBe(false);
      await page.pointer("[data-outside=before]");
      await page.pointer(trigger);
      await expect.poll(() => shown(page), { message: "hover shows it again", timeout: 3000 }).toBe(true);
    });

    if (component === "tooltip") {
      test("describes its trigger while it shows", async ({ page, expect }) => {
        await open(page, "Default");
        await focus(page, trigger);
        await expect.poll(() => shown(page), { timeout: 3000 }).toBe(true);
        await expect.poll(() => page.run((s) => t.ids(document.querySelector(s), "aria-describedby").map(t.text).join(), trigger)).toMatch(/\w/);
      });
    } else {
      test("stays while the pointer crosses to the card and rests on it", async ({ page, expect }) => {
        await open(page, "Default");
        await page.pointer(trigger);
        await expect.poll(() => shown(page), { timeout: 3000 }).toBe(true);
        // One pixel at a time over the gap between the two, as a slow hand would.
        const { x, from, to } = await page.run((s, c) => {
          const [a, b] = [s, c].map((selector) => document.querySelector(selector).getBoundingClientRect());
          return { x: a.left + a.width / 2, from: a.bottom - 3, to: b.top + 5 };
        }, trigger, content);
        const path = [];
        for (let y = from; y <= to; y++) path.push({ x, y });
        await page.pointerAlong(path);
        await pause(600);
        expect(await shown(page)).toBe(true);
      });
    }
  });
}
