// Dropdown Menu, Menubar and Context Menu: opening from the keyboard, moving through every item,
// submenus, and where focus goes once an item is chosen.
import { focus, focused, onEveryTarget, pause } from "../src/behavior.mjs";

const TRIGGER = "main [aria-haspopup=menu]";
const AREA = "main .context-menu-trigger";
const openMenus = (page) => page.run(() => t.menus().length);

/** After opening, focus is on an item or on the trigger: go to the first item from either. */
async function toFirstItem(page) {
  if (!(await focused(page)).startsWith("menuitem")) await page.press("ArrowDown");
  await page.press("Home");
}

/** Labels of the enabled items of the first open menu, in order, without those of its submenus. */
const itemsOf = (page) =>
  page.run(() => {
    const [menu] = t.menus();
    return [...menu.querySelectorAll("[role^=menuitem]")].filter((el) => el.closest("[role=menu]") === menu && !el.matches(":disabled, .disabled, [aria-disabled=true]")).map((el) => t.describe(el));
  });

/** Chooses the first item, or the one that has focus. */
async function choose(page, key = "Enter") {
  if (!(await focused(page)).startsWith("menuitem")) await page.press("ArrowDown");
  await page.press(key);
}

function choosing({ test, open, openWithKeyboard, returnsTo, component, source, major }) {
  const onTrigger = (page) => page.run((s) => document.activeElement === document.querySelector(s), returnsTo);

  test.for(["Enter", "Space"])("choosing an item with %s closes the menu and focus returns", async (key, { page, expect }) => {
    await openWithKeyboard(page, expect);
    await choose(page, key);
    await expect.poll(() => openMenus(page)).toBe(0);
    await expect.poll(() => onTrigger(page), { message: "focus is on the trigger" }).toBe(true);
    await pause();
    expect(await onTrigger(page), "and stays there").toBe(true);
    expect(await openMenus(page), "the key doesn't open the menu again").toBe(0);
  });

  test.for(["at once", "a moment later"])("an item that moves focus %s keeps it", async (when, { page, expect }) => {
    await openWithKeyboard(page, expect);
    await page.run((later) => {
      const move = () => document.querySelector("[data-outside=after]").focus();
      t.menus()[0].addEventListener("click", () => (later ? setTimeout(move, 50) : move()));
    }, when !== "at once");
    await choose(page);
    await expect.poll(() => openMenus(page)).toBe(0);
    await pause();
    expect(await focused(page)).toBe('button "outside after"');
  });

  test("a dialog opened from an item takes focus and gives it back to the trigger", async ({ page, expect }) => {
    let trigger = returnsTo;
    if (source === "react") {
      await open(page, "menu-dialog", "fixture");
      trigger = `[data-menu=${component}]`;
      await focus(page, trigger);
      await (component === "context-menu" ? page.pressContextMenuKey() : page.press("Enter"));
      await expect.poll(() => openMenus(page)).toBe(1);
    } else {
      await openWithKeyboard(page, expect);
      await page.run((v6) => {
        const field = '<input aria-label="Name">';
        document.body.insertAdjacentHTML("beforeend", v6
          ? `<dialog class="dialog" id="rename"><div class="dialog-body">${field}</div></dialog>`
          : `<div class="modal" id="rename" tabindex="-1"><div class="modal-dialog"><div class="modal-content">${field}</div></div></div>`);
        const item = t.menus()[0].querySelector("[role=menuitem]");
        item.dataset.bsToggle = v6 ? "dialog" : "modal";
        item.dataset.bsTarget = "#rename";
      }, major === 6);
    }
    await choose(page);
    await expect.poll(() => page.run(() => t.dialog()?.contains(document.activeElement)), { message: "focus is in the dialog" }).toBe(true);
    expect(await openMenus(page)).toBe(0);
    await pause(500); // Bootstrap 5.3 ignores Escape until the dialog has faded in
    await page.press("Escape");
    await expect.poll(() => page.run(() => Boolean(t.dialog()))).toBe(false);
    await expect.poll(() => page.run((s) => document.activeElement === document.querySelector(s), trigger), { message: "focus is on the trigger" }).toBe(true);
  });
}

function menuKeys({ test, openWithKeyboard, returnsTo }) {
  test("arrow keys reach every item, Home and End the ends", async ({ page, expect }) => {
    await openWithKeyboard(page, expect);
    const items = await itemsOf(page);
    expect(items.length).toBeGreaterThan(5);
    await toFirstItem(page);
    const visited = [await focused(page)];
    for (let i = 1; i < items.length; i++) {
      await page.press("ArrowDown");
      visited.push(await focused(page));
    }
    expect(visited).toEqual(items);
    await page.press("ArrowUp");
    expect(await focused(page), "ArrowUp").toBe(items.at(-2));
    await page.press("End");
    expect(await focused(page), "End").toBe(items.at(-1));
    await page.press("Home");
    expect(await focused(page), "Home").toBe(items[0]);
  });

  test("ArrowRight opens a submenu, ArrowLeft closes it", async ({ page, expect }) => {
    await openWithKeyboard(page, expect);
    await toFirstItem(page);
    const parent = await page.run(() => {
      const [menu] = t.menus();
      const sub = menu.querySelector("[role=menu]");
      const item = sub.previousElementSibling;
      item.dataset.parent = "";
      return t.describe(item);
    });
    for (let i = 0; i < 20 && (await focused(page)) !== parent; i++) await page.press("ArrowDown");
    expect(await focused(page)).toBe(parent);
    const expanded = () => page.run(() => document.querySelector("[data-parent]").getAttribute("aria-expanded"));
    await page.press("ArrowRight");
    await expect.poll(() => openMenus(page), { message: "submenu opens" }).toBe(2);
    await expect.poll(() => page.run(() => t.menus()[1]?.contains(document.activeElement)), { message: "focus moves into it" }).toBe(true);
    expect(await expanded()).toBe("true");
    await page.press("ArrowLeft");
    await expect.poll(() => openMenus(page), { message: "submenu closes" }).toBe(1);
    await expect.poll(() => focused(page), { message: "focus is back on its item" }).toBe(parent);
    expect(await expanded()).not.toBe("true");
  });

  test("Escape closes it and focus returns", async ({ page, expect }) => {
    await openWithKeyboard(page, expect);
    await page.press("ArrowDown", "Escape");
    await expect.poll(() => openMenus(page)).toBe(0);
    await expect.poll(() => page.run((s) => document.activeElement === document.querySelector(s), returnsTo), { message: "focus is on the trigger" }).toBe(true);
  });
}

onEveryTarget("dropdown-menu", (target) => {
  const { test, open } = target;
  const openWith = async (page, expect, key) => {
    await open(page, "Default");
    await focus(page, TRIGGER);
    await page.press(key);
    await expect.poll(() => openMenus(page), { message: `${key} opens it` }).toBe(1);
  };

  test.for(["Enter", "Space", "ArrowDown"])("%s opens it and an item takes focus", async (key, { page, expect }) => {
    await openWith(page, expect, key);
    expect(await page.run((s) => document.querySelector(s).getAttribute("aria-expanded"), TRIGGER)).toBe("true");
    const [first] = await itemsOf(page);
    if (key !== "ArrowDown" && (await focused(page)) !== first) await page.press("ArrowDown");
    await expect.poll(() => focused(page)).toBe(first);
    await page.press("Escape");
    await expect.poll(() => page.run((s) => document.querySelector(s).getAttribute("aria-expanded"), TRIGGER)).toBe("false");
  });

  if (target.source === "react") {
    test("a disabled item made from a link component looks disabled and is skipped", async ({ page, expect }) => {
      await open(page, "menu-nested", "fixture");
      await focus(page, "[data-links]");
      await page.press("Enter");
      await expect.poll(() => openMenus(page)).toBe(1);
      if (!(await focused(page)).startsWith("menuitem")) await page.press("ArrowDown");
      await expect.poll(() => focused(page)).toBe('menuitem "Profile"');
      expect(
        await page.run(() => {
          const link = t.menus()[0].querySelector("a");
          return [link.getAttribute("aria-disabled"), getComputedStyle(link).pointerEvents];
        }),
      ).toEqual(["true", "none"]);
    });
  }

  const enter = (page, expect) => openWith(page, expect, "Enter");
  menuKeys({ test, openWithKeyboard: enter, returnsTo: TRIGGER });
  choosing({ ...target, component: "dropdown-menu", openWithKeyboard: enter, returnsTo: TRIGGER });
});

onEveryTarget("menubar", (target) => {
  const openWithKeyboard = async (page, expect) => {
    await target.open(page, "Default");
    await focus(page, TRIGGER);
    await page.press("Enter");
    await expect.poll(() => openMenus(page)).toBe(1);
  };
  choosing({ ...target, component: "menubar", openWithKeyboard, returnsTo: TRIGGER });
});

onEveryTarget("context-menu", (target) => {
  const { test, open, source, major } = target;
  const openWithKeyboard = async (page, expect) => {
    await open(page, "Default");
    await focus(page, "[data-outside=before]");
    await page.press("Tab");
    expect(await page.run((s) => document.activeElement === document.querySelector(s), AREA), "Tab reaches the area").toBe(true);
    await page.pressContextMenuKey();
    await expect.poll(() => openMenus(page), { message: "the context menu key opens it" }).toBe(1);
  };

  test("opens on a right click", async ({ page, expect }) => {
    await open(page, "Default");
    await page.pointer(AREA, "right");
    await expect.poll(() => openMenus(page), { message: "a right click opens it" }).toBe(1);
  });

  test("opens from the keyboard, with focus on an item", async ({ page, expect }) => {
    await openWithKeyboard(page, expect);
    if (!(await focused(page)).startsWith("menuitem")) await page.press("ArrowDown");
    await expect.poll(() => focused(page)).toMatch(/^menuitem/);
  });

  // A row with its own Dropdown Menu, in an area with a Context Menu.
  test("a dropdown menu inside the area keeps to itself", async ({ page, expect }) => {
    const inArea = (selector) => page.run((s) => document.activeElement === document.querySelector(s), selector);
    if (source === "react") await open(page, "menu-nested", "fixture");
    else {
      await open(page, "Default");
      await page.run((v6) => {
        const [toggle, menu, item] = v6 ? ["menu", "menu", "menu-item"] : ["dropdown", "dropdown-menu", "dropdown-item"];
        document.querySelector("main .context-menu-trigger").insertAdjacentHTML("beforeend",
          `<div class="dropdown"><button type="button" data-actions data-bs-toggle="${toggle}" aria-haspopup="menu">Actions</button><div class="${menu}" role="menu"><button type="button" class="${item}" role="menuitem">Archive</button></div></div>`);
      }, major === 6);
    }
    await focus(page, AREA);
    await page.pressContextMenuKey();
    await expect.poll(() => openMenus(page)).toBe(1);
    const [first] = await itemsOf(page);
    await expect.poll(() => focused(page), { message: "focus is on the context menu's first item" }).toBe(first);
    await page.press("Escape");
    await expect.poll(() => openMenus(page)).toBe(0);
    await expect.poll(() => inArea(AREA), { message: "focus is on the area" }).toBe(true);
    await focus(page, "[data-actions]");
    await page.press("Enter");
    await expect.poll(() => openMenus(page)).toBe(1);
    await choose(page);
    await expect.poll(() => openMenus(page)).toBe(0);
    await expect.poll(() => inArea("[data-actions]"), { message: "focus is on the dropdown's trigger" }).toBe(true);
    await pause();
    expect(await inArea("[data-actions]"), "and stays there").toBe(true);
  });

  if (source === "react") {
    test("asChild keeps the child's own onContextMenu", async ({ page, expect }) => {
      await open(page, "menu-nested", "fixture");
      await page.pointer(AREA, "right");
      await expect.poll(() => openMenus(page)).toBe(1);
      expect(await page.run(() => t.text(document.querySelector("output")))).toBe("1");
    });
  }

  menuKeys({ test, openWithKeyboard, returnsTo: AREA });
  choosing({ ...target, component: "context-menu", openWithKeyboard, returnsTo: AREA });
});
