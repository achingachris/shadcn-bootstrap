// Date Picker (Bootstrap 6 only): the calendar Bootstrap adds to <body> goes when the component does.
import { onEveryTarget } from "../src/behavior.mjs";

const calendars = (page) => page.run(() => document.querySelectorAll("body > [id^=bs-datepicker-calendar]").length);

onEveryTarget(
  "date-picker",
  ({ test, open }) => {
    test.for(["field", "button"])("the %s takes its open calendar with it", async (name, { page, expect }) => {
      await open(page, "date-picker-removed", "fixture");
      await page.pointer(`[data-case=${name}]`, "left");
      await expect.poll(() => calendars(page), { message: "the calendar opens" }).toBe(1);
      await page.run(() => document.querySelector("[data-remove]").click());
      await expect.poll(() => calendars(page), { message: "the calendar is gone" }).toBe(0);
      expect(await page.run(() => window.pageErrors)).toEqual([]);
    });

    test("asChild keeps the child's own ref", async ({ page, expect }) => {
      await open(page, "date-picker-removed", "fixture");
      await page.run(() => document.querySelector("[data-own-ref]").click());
      expect(await page.run(() => document.activeElement.dataset.case)).toBe("button");
    });
  },
  { majors: [6], sources: ["react"] },
);
