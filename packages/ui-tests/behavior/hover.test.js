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
      for (const [side, dx, dy] of [["bottom", 0, 1], ["top", 0, -1], ["right", 1, 0], ["left", -1, 0]]) {
        test(`stays while the pointer crosses to a card on the ${side} and rests on it`, async ({ page, expect }) => {
          await open(page, "Sides");
          // In the middle of the page, so a card has room on every side.
          await page.run((c, side) => {
            const card = [...document.querySelectorAll(c)].find((el) => (el.dataset.side ?? "bottom") === side);
            card.parentElement.style = "position: fixed; top: 45%; left: 45%";
            card.parentElement.dataset.crossing = "";
          }, content, side);
          const cardShown = () => page.run(() => t.visible(document.querySelector("[data-crossing] > .hover-card-content")));
          await page.pointer("[data-crossing] > .hover-card-trigger");
          await expect.poll(cardShown, { timeout: 3000 }).toBe(true);
          await pause(200); // The card has grown to its size.
          // One pixel at a time over the gap between the two, as a slow hand would.
          const path = await page.run((dx, dy) => {
            const [a, b] = ["trigger", "content"].map((part) => document.querySelector(`[data-crossing] > .hover-card-${part}`).getBoundingClientRect());
            const start = { x: a.left + a.width / 2 + dx * (a.width / 2 - 3), y: a.top + a.height / 2 + dy * (a.height / 2 - 3) };
            const gap = Math.max(b.left - a.right, a.left - b.right, b.top - a.bottom, a.top - b.bottom);
            return Array.from({ length: Math.ceil(gap) + 9 }, (_, i) => ({ x: start.x + dx * i, y: start.y + dy * i }));
          }, dx, dy);
          await page.pointerAlong(path);
          await pause(600);
          expect(await cardShown()).toBe(true);
        });
      }

      // openDelay and closeDelay (700ms and 300ms), timed in the page from the pointer's own events.
      for (const [example, openDelay, closeDelay, limit] of [["Default", 700, 300], ["Trigger delays", 100, 200, 650]]) {
        test(`${example}: opens and closes after its delays`, async ({ page, expect }) => {
          await open(page, example);
          await page.pointer("[data-outside=before]");
          await page.run((c) => {
            const card = document.querySelector(c);
            const times = (window.hoverTimes = {});
            card.parentElement.addEventListener("pointerenter", () => (times.enter = performance.now()));
            card.parentElement.addEventListener("pointerleave", () => (times.leave = performance.now()));
            let was = false;
            (function watch() {
              const is = t.visible(card);
              if (is !== was) times[is ? "open" : "close"] = performance.now();
              was = is;
              requestAnimationFrame(watch);
            })();
          }, content);
          const times = () => page.run(() => window.hoverTimes);
          await page.pointer(trigger);
          await expect.poll(async () => (await times()).open, { timeout: 5000 }).toBeTruthy();
          await page.pointer("[data-outside=before]");
          await expect.poll(async () => (await times()).close, { timeout: 5000 }).toBeTruthy();
          const { enter, open: opened, leave, close } = await times();
          expect(opened - enter, "ms from hover to open").toBeGreaterThanOrEqual(openDelay - 20);
          expect(close - leave, "ms from leaving to closed").toBeGreaterThanOrEqual(closeDelay - 20);
          if (limit) expect(opened - enter, "ms from hover to open").toBeLessThan(limit);
        });
      }

      test("closed, it takes no space, and keys and assistive tech pass it by", async ({ page, expect }) => {
        await open(page, "Sides");
        // Each trigger in the corners of the page, where an open card would stick out.
        const wider = await page.run((s) => {
          const { documentElement: html } = document;
          const cards = [...document.querySelectorAll(s)].map((trigger) => trigger.closest(".hover-card"));
          const out = [];
          for (const dir of ["ltr", "rtl"]) {
            html.dir = dir;
            for (const card of cards) {
              for (const corner of ["top: 0; left: 0", "top: 0; right: 0", "bottom: 0; left: 0", "bottom: 0; right: 0"]) {
                for (const align of ["", "start", "end"]) {
                  const box = document.createElement("div");
                  box.style = "position: fixed; inset: 0 auto auto 0; width: 200px; height: 100px; overflow: auto";
                  const copy = card.cloneNode(true);
                  copy.style = `position: absolute; ${corner}`;
                  const panel = copy.querySelector(".hover-card-content");
                  if (align) panel.dataset.align = align;
                  box.append(copy);
                  document.body.append(box);
                  if (box.scrollWidth > box.clientWidth || box.scrollHeight > box.clientHeight) out.push(`${dir} ${panel.dataset.side ?? "bottom"} ${align} (${corner})`);
                  box.remove();
                }
              }
            }
          }
          html.dir = "ltr";
          return out;
        }, trigger);
        expect(wider, "closed cards that make their container scroll").toEqual([]);

        await page.run((c) => document.querySelectorAll(c).forEach((card) => card.append(Object.assign(document.createElement("button"), { className: "inside", textContent: "Inside" }))), content);
        const reachable = await page.run(() => {
          return [...document.querySelectorAll(".inside")].filter((button) => {
            button.focus();
            return document.activeElement === button || button.checkVisibility({ visibilityProperty: true });
          }).length;
        });
        expect(reachable, "buttons in closed cards that take focus").toBe(0);
      });
    }
  });
}
