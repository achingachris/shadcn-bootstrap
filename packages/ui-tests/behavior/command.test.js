// A Command list longer than its 300px scrolls. Its groups never shrink, which would cut off items.
import { describe, expect } from "vitest";
import { test } from "../src/browser.mjs";

describe("Command", () => {
  test.for([6, 5])("a long list scrolls and keeps every item whole, on Bootstrap %i", async (major, { page }) => {
    await page.open(`/head/${major}/command/command?freeze`);
    const result = await page.run(() => {
      const list = document.querySelector(".command-list");
      const groups = [...list.querySelectorAll(".command-group")];
      for (const group of groups) for (let i = 0; i < 6; i++) group.append(group.querySelector(".command-item").cloneNode(true));
      return { groups: groups.length, cut: groups.filter((group) => group.scrollHeight > group.clientHeight).length, scrolls: list.scrollHeight > list.clientHeight };
    });
    expect(result).toEqual({ groups: 2, cut: 0, scrolls: true });
  });
});
