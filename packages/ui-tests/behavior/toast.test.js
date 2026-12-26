// Toast: messages are in a live region that is on the page first, and can be dismissed from the keyboard.
import { onEveryTarget } from "../src/behavior.mjs";

onEveryTarget("toast", ({ test, open }) => {
  test("every message is in a named, polite live region", async ({ page, expect }) => {
    await open(page, "Types");
    const toasts = await page.run(() =>
      [...document.querySelectorAll(".toast")].filter(t.visible).map((toast) => {
        const region = toast.parentElement.closest("[aria-live], [role=status], [role=alert], [role=log]");
        return { message: t.text(toast), live: region?.getAttribute("aria-live") ?? { status: "polite", log: "polite", alert: "assertive" }[region?.getAttribute("role")], named: Boolean(region?.getAttribute("aria-label")), nested: Boolean(toast.closest("[aria-live] [aria-live]")) };
      }),
    );
    expect(toasts.length).toBeGreaterThan(1);
    for (const toast of toasts) expect(toast).toEqual({ message: expect.stringMatching(/\w/), live: "polite", named: true, nested: false });
  });

  test("the close button dismisses it from the keyboard", async ({ page, expect }) => {
    await open(page, "Close button");
    const count = () => page.run(() => [...document.querySelectorAll(".toast")].filter(t.visible).length);
    const before = await count();
    expect(before).toBeGreaterThan(0);
    await page.run(() => document.querySelector(".toast [data-bs-dismiss=toast]").focus());
    await page.press("Enter");
    await expect.poll(count).toBe(before - 1);
  });
});
