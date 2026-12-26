// Carousel: a button that disables itself at the end hands its focus to the other one.
import { focus, onEveryTarget, pause } from "../src/behavior.mjs";

onEveryTarget("carousel", ({ test, open }) => {
  test("focus stays on a button at both ends", async ({ page, expect }) => {
    await open(page, "Default");
    const slides = await page.run(() => document.querySelectorAll("main .carousel-item").length);
    const state = () =>
      page.run(() => {
        const { left, width } = document.querySelector("main .carousel").getBoundingClientRect();
        const shown = [...document.querySelectorAll("main .carousel-item")].findIndex((el) => t.visible(el) && Math.abs(el.getBoundingClientRect().left - left) < width / 2);
        const el = document.activeElement;
        return { shown, on: el.dataset.bsSlide ?? el.localName, disabled: el.matches(":disabled") };
      });
    for (const [direction, end] of [["next", slides - 1], ["prev", 0]]) {
      await focus(page, `main [data-bs-slide=${direction}]`);
      for (let i = 1; i < slides; i++) {
        await page.press("Enter");
        const now = direction === "next" ? i : slides - 1 - i;
        await expect.poll(async () => (await state()).shown, { message: `${direction} ${i}` }).toBe(now);
        await pause(700); // Bootstrap ignores a click while it slides.
      }
      const { shown, on, disabled } = await state();
      expect(shown).toBe(end);
      expect(["prev", "next"]).toContain(on);
      expect(disabled).toBe(false);
    }
  });
});
