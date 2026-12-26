// Select and Combobox (Bootstrap 6 only): every option can be reached and chosen from the keyboard,
// ARIA says what is on screen, and the value is part of the form.
import { focus, focused, onEveryTarget, pause } from "../src/behavior.mjs";

const TRIGGER = "main [role=combobox]:not(:disabled)";
const options = (page) =>
  page.run(() =>
    [...document.querySelectorAll("[role=option]")].filter((el) => t.visible(el) && !el.matches(":disabled, .disabled, [aria-disabled=true]")).map((el) => t.describe(el)),
  );
const state = (page) =>
  page.run((s) => {
    const trigger = document.querySelector(s);
    const [list] = t.ids(trigger, "aria-controls");
    return { expanded: trigger.getAttribute("aria-expanded"), listVisible: t.visible(list) };
  }, TRIGGER);
const OPEN = { expanded: "true", listVisible: true };
const CLOSED = { expanded: "false", listVisible: false };

/** The form's value as a browser would send it. The example is put into a form before it is used. */
const putInForm = (page) =>
  page.run(() => {
    const main = document.querySelector("main");
    const form = document.createElement("form");
    main.before(form);
    form.append(main);
  });
const submitted = (page) => page.run(() => [...new FormData(document.querySelector("form"))]);

const COMPONENTS = {
  select: { Default: "grouped", Scrollable: "several groups", "Sizes and states": "without groups" },
  combobox: { Default: "with a search field", Popover: "with icons", Form: "with a value" },
};

for (const [component, examples] of Object.entries(COMPONENTS)) {
  onEveryTarget(
    component,
    ({ test, open, source }) => {
      const openList = async (page, expect, example, key = "ArrowDown") => {
        await open(page, example);
        await focus(page, TRIGGER);
        expect((await state(page)).expanded).toBe("false");
        await page.press(key);
        await expect.poll(() => state(page), { message: `${key} opens the list` }).toEqual(OPEN);
      };

      // The first thing done on the page: Bootstrap creates its instance on a click, too late for a key.
      test.for(["ArrowDown", "Enter", "Space"])("%s opens it before any click", async (key, { page, expect }) => {
        await openList(page, expect, "Default", key);
      });

      test.for(Object.entries(examples))("arrow keys visit every option: %s, %s", async ([example], { page, expect }) => {
        await openList(page, expect, example, "Enter");
        const all = await options(page);
        expect(all.length).toBeGreaterThan(3);
        // From the search field or the selected option to the first one.
        if (!(await focused(page)).startsWith("option")) await page.press("ArrowDown");
        for (let i = 0; i < all.length && (await focused(page)) !== all[0]; i++) await page.press("ArrowUp");
        const visited = [await focused(page)];
        for (let i = 1; i < all.length; i++) {
          await page.press("ArrowDown");
          visited.push(await focused(page));
        }
        expect(visited).toEqual(all);
        const back = [];
        for (let i = 1; i < all.length; i++) {
          await page.press("ArrowUp");
          back.push(await focused(page));
        }
        expect(back).toEqual(all.slice(0, -1).reverse());
      });

      test("Home and End go to the first and last option", async ({ page, expect }) => {
        await openList(page, expect, "Default");
        const all = await options(page);
        if (!(await focused(page)).startsWith("option")) await page.press("ArrowDown");
        await page.press("End");
        await expect.poll(() => focused(page), { message: "End" }).toBe(all.at(-1));
        await page.press("Home");
        await expect.poll(() => focused(page), { message: "Home" }).toBe(all[0]);
      });

      test("Escape closes it, keeps the value and returns focus", async ({ page, expect }) => {
        await openList(page, expect, "Default");
        await page.press("ArrowDown", "Escape");
        await expect.poll(() => state(page)).toEqual(CLOSED);
        await expect.poll(() => page.run((s) => document.activeElement === document.querySelector(s), TRIGGER)).toBe(true);
        expect(await page.run(() => document.querySelectorAll("[role=option][aria-selected=true]").length)).toBe(0);
      });

      test("Enter chooses: label, aria-selected and form value agree", async ({ page, expect }) => {
        await open(page, "Form");
        await putInForm(page);
        await focus(page, TRIGGER);
        await page.press("Enter");
        await expect.poll(() => state(page)).toEqual(OPEN);
        if (!(await focused(page)).startsWith("option")) await page.press("ArrowDown");
        await page.press("ArrowDown", "ArrowDown");
        const chosen = await page.run(() => ({ label: t.text(t.active()), value: t.active().dataset.bsValue }));
        expect(chosen.value).toBeTruthy();
        const before = await submitted(page);
        expect(before.map(([, value]) => value), "a new value").not.toContain(chosen.value);
        await page.press("Enter");
        await expect.poll(() => state(page), { message: "the list closes" }).toEqual(CLOSED);
        await expect.poll(() => page.run(() => [...document.querySelectorAll("[role=option][aria-selected=true]")].map((el) => t.text(el)))).toEqual([chosen.label]);
        expect(await page.run((s) => t.text(document.querySelector(s)), TRIGGER)).toBe(chosen.label);
        expect(await submitted(page)).toEqual([[expect.stringMatching(/\w/), chosen.value]]);
        expect(await page.run((s) => document.activeElement === document.querySelector(s), TRIGGER), "focus is on the trigger").toBe(true);
      });

      if (component === "select" && source === "react") {
        const labels = (page) =>
          page.run(() =>
            Object.fromEntries(
              [...document.querySelectorAll("[data-case]")].map((el) => [
                el.dataset.case,
                [t.text(el), ...[...el.closest(".select").querySelectorAll("[role=option]")].filter((o) => o.ariaSelected === "true" && o.matches(".selected")).map((o) => o.dataset.bsValue)].join(" "),
              ]),
            ),
          );
        const last = async (page, expect, name) => {
          await focus(page, `[data-case=${name}]`);
          await page.press("Enter");
          await expect.poll(async () => (await options(page)).length).toBe(3);
          if (!(await focused(page)).startsWith("option")) await page.press("ArrowDown");
          await page.press("End", "Enter");
          await expect.poll(async () => (await options(page)).length).toBe(0);
        };

        test("resetting the form goes back to the first value, shown and submitted", async ({ page, expect }) => {
          await open(page, "select-values", "fixture");
          const before = [await labels(page), await submitted(page)];
          expect(before[0]).toMatchObject({ preset: "Apple apple", empty: "Pick" });
          for (let i = 0; i < 2; i++) {
            await last(page, expect, "preset");
            await last(page, expect, "empty");
            await expect.poll(() => labels(page)).toMatchObject({ preset: "Cherry cherry", empty: "Cherry cherry" });
            expect((await submitted(page)).map(([, value]) => value)).toEqual(["cherry", "cherry"]);
            await page.run(() => document.querySelector("[type=reset]").click());
            await expect.poll(async () => [await labels(page), await submitted(page)]).toEqual(before);
          }
        });

        test("a controlled value that stays the same stays selected", async ({ page, expect }) => {
          await open(page, "select-values", "fixture");
          await last(page, expect, "fixed");
          await pause();
          expect((await labels(page)).fixed).toBe("Apple apple");
        });

        test("options that arrive after the value show it", async ({ page, expect }) => {
          await open(page, "select-values", "fixture");
          expect((await labels(page)).late).toBe("Pick");
          await page.run(() => document.querySelector("[data-load]").click());
          await expect.poll(async () => (await labels(page)).late).toBe("Banana banana");
        });
      }

      if (component === "combobox") {
        test("Enter in the search field doesn't submit the form", async ({ page, expect }) => {
          await open(page, "Default");
          await putInForm(page);
          await page.run(() => {
            window.submits = 0;
            document.querySelector("form").addEventListener("submit", (event) => {
              event.preventDefault();
              window.submits++;
            });
          });
          await focus(page, TRIGGER);
          await page.press("Enter");
          await expect.poll(() => state(page)).toEqual(OPEN);
          await page.type("nu");
          expect(await page.run(() => document.activeElement.matches(".combobox-search-input"))).toBe(true);
          await page.press("Enter");
          await pause();
          expect(await page.run(() => window.submits)).toBe(0);
        });

        test("typing filters, then the arrow keys move through what is left", async ({ page, expect }) => {
          await openList(page, expect, "Default", "Enter");
          const all = await options(page);
          await page.type("nu");
          await expect.poll(() => options(page)).not.toEqual(all);
          const left = await options(page);
          expect(left.length).toBeGreaterThan(0);
          await page.press("ArrowDown");
          await expect.poll(() => focused(page)).toBe(left[0]);
          await page.press("Enter");
          await expect.poll(() => state(page)).toEqual(CLOSED);
          expect(await page.run((s) => `option "${t.text(document.querySelector(s))}"`, TRIGGER)).toBe(left[0]);
        });

        test("Multiple: options are chosen from the keyboard and every value submits", async ({ page, expect }) => {
          await open(page, "Multiple");
          await putInForm(page);
          const INPUT = "main .combobox-input";
          const items = () => page.run(() => [...document.querySelectorAll("main .menu.show .menu-item")].filter(t.visible).map(t.text));
          await focus(page, INPUT);
          await page.press("ArrowDown");
          await expect.poll(items, { message: "ArrowDown opens the list" }).toHaveLength(3);
          expect((await submitted(page)).map(([, value]) => value)).toEqual(["design"]);
          for (let i = 0; i < 4 && !(await focused(page)).includes("Accessibility"); i++) await page.press("ArrowDown");
          expect(await focused(page)).toContain("Accessibility");
          await page.press("Enter");
          await pause(50);
          await expect.poll(async () => (await submitted(page)).map(([, value]) => value)).toEqual(["design", "accessibility"]);
        });
      }
    },
    { majors: [6] },
  );
}
