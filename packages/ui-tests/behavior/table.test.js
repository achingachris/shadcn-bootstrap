// Table: its container is a tab stop, with a name, only while the table scrolls sideways. In plain HTML
// the markup decides, so these are for the React component.
import { onEveryTarget, pause } from "../src/behavior.mjs";

const container = (page) =>
  page.run(() => {
    const el = document.querySelector("main .table-container");
    return { scrolls: el.scrollWidth > el.clientWidth, tabindex: el.getAttribute("tabindex"), role: el.getAttribute("role"), label: el.getAttribute("aria-label") };
  });
const resize = (page, width) => page.run((w) => (document.querySelector("main").style.width = w), width);

onEveryTarget("table", ({ test, open }) => {
  test("the container takes focus while the table is wider than it", async ({ page, expect }) => {
    await open(page, "Default");
    const caption = await page.run(() => t.text(document.querySelector("main caption")));
    const still = { scrolls: false, tabindex: null, role: null, label: null };
    await expect.poll(() => container(page)).toEqual(still);
    await resize(page, "12rem");
    await expect.poll(() => container(page)).toEqual({ scrolls: true, tabindex: "0", role: "group", label: caption });
    await resize(page, "");
    await expect.poll(() => container(page)).toEqual(still);
  });

  test("not when something in the table takes focus already", async ({ page, expect }) => {
    await open(page, "Selected rows");
    await resize(page, "12rem");
    await pause();
    expect(await container(page)).toEqual({ scrolls: true, tabindex: null, role: null, label: null });
  });
}, { sources: ["react"] });
