// Slider: React keeps its value, so resetting the form is up to the component.
import { focus, onEveryTarget } from "../src/behavior.mjs";

const state = (page) =>
  page.run(() => ({
    value: new FormData(document.querySelector("form")).get("volume"),
    fill: Number(getComputedStyle(document.querySelector("[data-slot=slider]")).getPropertyValue(document.querySelector("[data-slot=slider]").matches("input") ? "--sb-slider-fill" : "--bs-range-fill")),
  }));

onEveryTarget(
  "slider",
  ({ test, open }) => {
    test("resetting the form goes back to the first value, thumb and fill", async ({ page, expect }) => {
      await open(page, "slider-reset", "fixture");
      expect(await state(page)).toEqual({ value: "20", fill: 0.2 });
      await focus(page, "[type=range]");
      await page.press("End");
      await expect.poll(() => state(page)).toEqual({ value: "100", fill: 1 });
      await page.run(() => document.querySelector("[type=reset]").click());
      await expect.poll(() => state(page)).toEqual({ value: "20", fill: 0.2 });
    });
  },
  { sources: ["react"] },
);
