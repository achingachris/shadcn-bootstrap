// Input OTP: Bootstrap draws the slots over one input.
import { focus, onEveryTarget } from "../src/behavior.mjs";

onEveryTarget("input-otp", ({ test, open, source }) => {
  test("typing fills the input and its slots", async ({ page, expect }) => {
    await open(page, "Pattern");
    const state = () => page.run(() => ({ value: document.querySelector("main .otp-input").value, slots: [...document.querySelectorAll("main .otp-slot")].map((el) => el.textContent.trim()).join("") }));
    await expect.poll(() => page.run(() => document.querySelectorAll("main .otp-slot").length)).toBe(6);
    await focus(page, "main .otp-input");
    await page.type("12a34");
    await expect.poll(state).toEqual({ value: "1234", slots: "1234" });
  });

  // Bootstrap changes what has data-bs-otp while the page loads. In server-rendered markup that is
  // before React hydrates it, which React reports as a mismatch.
  if (source === "react") {
    test("Bootstrap leaves server-rendered markup alone", async ({ page, expect }) => {
      await open(page, "Pattern");
      expect(await page.run(() => document.querySelectorAll("[data-bs-otp]").length)).toBe(0);
    });
  }
}, { majors: [6] });
