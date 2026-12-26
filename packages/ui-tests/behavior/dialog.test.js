// Dialog, Sheet and Drawer: focus goes in, stays in, and comes back.
import { focus, focused, onEveryTarget, pause } from "../src/behavior.mjs";

const TRIGGER = "main [aria-haspopup=dialog]";
const EXAMPLES = { dialog: "Edit profile", sheet: "Edit profile", drawer: "Move goal" };

for (const [component, example] of Object.entries(EXAMPLES)) {
  onEveryTarget(component, ({ test, open }) => {
    const openDialog = async (page, expect) => {
      await open(page, example);
      await focus(page, TRIGGER);
      await page.press("Enter");
      await expect.poll(() => page.run(() => Boolean(t.dialog())), { message: "Enter on the trigger opens it" }).toBe(true);
      await expect.poll(() => page.run(() => Boolean(t.dialog()?.contains(document.activeElement))), { message: "focus moves in" }).toBe(true);
    };

    test("Enter opens it as a named, described modal with focus inside", async ({ page, expect }) => {
      await openDialog(page, expect);
      const state = await page.run(() => {
        const dialog = t.dialog();
        return {
          name: dialog.getAttribute("aria-label") ?? t.ids(dialog, "aria-labelledby").map(t.text).join(" "),
          described: t.ids(dialog, "aria-describedby").every((el) => el && t.text(el)),
          modal: dialog.matches(":modal") || dialog.getAttribute("aria-modal") === "true",
        };
      });
      expect(state).toEqual({ name: expect.stringMatching(/\w/), described: true, modal: true });
    });

    test.for(["Tab", "Shift+Tab"])("%s stays inside", async (key, { page, expect }) => {
      await openDialog(page, expect);
      const visited = [];
      for (let i = 0; i < 9; i++) {
        await page.press(key);
        const now = await page.run(() => ({
          inPage: document.hasFocus() && ![document.body, document.documentElement].includes(document.activeElement),
          inside: t.dialog().contains(document.activeElement),
          what: t.describe(document.activeElement),
        }));
        // Past the last control focus may go to the browser's own toolbar, as it does with a native
        // modal. WebDriver can't press keys there, so the way back in is the next test.
        if (!now.inPage) break;
        visited.push(now);
      }
      expect(visited.length, "the key moves focus").toBeGreaterThan(0);
      expect(visited.filter((step) => !step.inside).map((step) => step.what), "focused outside").toEqual([]);
    });

    test("focus can't be put on the page behind it", async ({ page, expect }) => {
      await openDialog(page, expect);
      for (const where of ["before", "after"]) {
        await page.run((w) => document.querySelector(`[data-outside=${w}]`).focus(), where);
        expect(await page.run(() => t.dialog().contains(document.activeElement)), `after focus() on the button ${where}`).toBe(true);
      }
    });

    test("Escape closes it and focus returns to the trigger", async ({ page, expect }) => {
      await openDialog(page, expect);
      await page.press("Escape");
      await expect.poll(() => page.run(() => Boolean(t.dialog())), { message: "Escape closes it" }).toBe(false);
      await expect.poll(() => page.run((s) => document.activeElement === document.querySelector(s), TRIGGER), { message: "focus is on the trigger" }).toBe(true);
    });

    test("a close button works from the keyboard and focus returns", async ({ page, expect }) => {
      await openDialog(page, expect);
      await page.run(() => t.dialog().querySelector("[data-bs-dismiss]").focus());
      await page.press("Enter");
      await expect.poll(() => page.run(() => Boolean(t.dialog())), { message: "it closes" }).toBe(false);
      await expect.poll(() => page.run((s) => document.activeElement === document.querySelector(s), TRIGGER), { message: "focus is on the trigger" }).toBe(true);
      await pause();
      expect(await focused(page), "focus stays there").not.toBe("page");
    });
  });
}
