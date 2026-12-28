// Every control in every component example (Bootstrap 6 and 5.3), and in the menus, dialogs and panels
// they open, shows where the focus is: in light, dark and forced colors. The test presses Tab through the
// page and compares two pictures of each control, with and without focus, so it also sees a ring that
// something clips, fades or covers.
import sharp from "sharp";
import { describe } from "vitest";
import { test } from "../src/browser.mjs";
import { componentPages, shard } from "../src/pages.mjs";

const MODES = {
  light: { theme: "light" },
  dark: { theme: "dark" },
  // Only what the first pass didn't reach: some controls are hidden on wide screens.
  "375px": { theme: "light", width: 375, height: 812 },
  "forced colors": { theme: "light", forcedColors: true },
};
const ROOM = 12; // px around the control: its ring, or the ring of a box it sits in
const CONTRAST = 3; // WCAG 2.4.13 and 1.4.11, between the same pixel with and without focus

const channel = Array.from({ length: 256 }, (_, i) => (i / 255 <= 0.04045 ? i / 255 / 12.92 : ((i / 255 + 0.055) / 1.055) ** 2.4));
const luminance = (data, i) => 0.2126 * channel[data[i]] + 0.7152 * channel[data[i + 1]] + 0.0722 * channel[data[i + 2]];

/** How many pixels differ by the contrast an indicator needs. */
async function changed(a, b) {
  const [one, two] = await Promise.all([a, b].map((png) => sharp(png).removeAlpha().raw().toBuffer()));
  let count = 0;
  for (let i = 0; i < one.length; i += 3) {
    const [x, y] = [luminance(one, i), luminance(two, i)];
    if ((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) >= CONTRAST) count++;
  }
  return count;
}

/** Runs in the page before anything else in it has focus. */
function prepare() {
  window.hadFocus = new Set();
  // Tab selects a field's text, which is no focus indicator. Nor is the tooltip a control opens. The
  // margin leaves room for a carousel's arrows, which sit outside it.
  document.head.insertAdjacentHTML(
    "beforeend",
    "<style>::selection { color: inherit !important; background: transparent !important } .tooltip { opacity: 0 !important } @media (width > 600px) { main { margin-inline: 4rem } }</style>",
  );
  /** What to look at for the control with focus, or null when it had focus before. */
  window.focused = (room) => {
    const el = document.activeElement;
    if (!el || el === document.body || el === document.documentElement || window.hadFocus.has(el)) return null;
    window.hadFocus.add(el);
    // An input in a drawn control (a toggle, a card to choose) shows its focus on the label.
    const box = (node) => node.getBoundingClientRect();
    const hidden = (node) => box(node).width < 4 || box(node).height < 4 || getComputedStyle(node).clipPath !== "none" || getComputedStyle(node).opacity === "0";
    const { left, top, right, bottom } = box(el.closest("label") ?? (hidden(el) ? el.parentElement : el));
    const x = Math.max(0, Math.floor(left - room));
    const y = Math.max(0, Math.floor(top - room));
    const attributes = [...el.attributes].filter((a) => /^(class|type|role|aria-(selected|current|checked|pressed|expanded|invalid)|checked|readonly)$/.test(a.name));
    const parent = [el.parentElement.localName, ...el.parentElement.classList].join(".");
    return {
      // One of each kind of control: same markup, same kind of parent.
      shape: `${parent} > ${el.localName}${attributes.map((a) => `[${a.name}="${a.value}"]`).join("")}${el.checked ? ":checked" : ""}`,
      clip: { x, y, width: Math.min(innerWidth, Math.ceil(right + room)) - x, height: Math.min(innerHeight, Math.ceil(bottom + room)) - y },
      // The browser's own ring takes the system's colors, which this emulation of forced colors doesn't.
      native: getComputedStyle(el).outlineStyle === "auto",
      // As many pixels as a 1px line along two sides. On a wide control the indicator can be one part, such as a slider's thumb.
      needs: Math.min(100, right - left + bottom - top),
    };
  };
}

/** Runs in the page: the controls inside what a trigger opened, except those only the pointer uses. Returns how many. */
function collect() {
  const layers = ":is(.menu, .dropdown-menu, dialog, .modal, .offcanvas, .popover, .collapse, .tab-pane, [data-vc=calendar])";
  window.items = [...document.querySelectorAll(`${layers} :is(a[href], button, input, select, textarea, [tabindex], [role^=menuitem], [role=option])`)].filter(
    (el) => !el.matches(":disabled, .disabled, [aria-disabled=true], [tabindex='-1']:not([role])") && el.checkVisibility({ visibilityProperty: true }),
  );
  return window.items.length;
}

describe("focus indicator", () => {
  test.for(shard(componentPages()))("%s", async (name, { page }) => {
    const problems = new Map();
    let mode;
    let seen;
    let light;
    const open = async () => {
      const { theme, ...options } = MODES[mode];
      await page.open(`/head/${name}?freeze&client&theme=${theme}`, options);
      await page.run(prepare);
    };
    const check = async (control, opener = "") => {
      if (!control || seen.has(control.shape) || (MODES[mode].forcedColors && control.native)) return;
      seen.add(control.shape);
      const fail = (why) => problems.set(opener + control.shape, [...(problems.get(opener + control.shape) ?? []), `${mode} (${why})`]);
      if (control.clip.width <= 0 || control.clip.height <= 0) return fail("off screen");
      const on = await page.clip(control.clip);
      await page.run(() => (window.wasFocused = document.activeElement).blur());
      const off = await page.clip(control.clip);
      await page.run(() => window.wasFocused.focus({ focusVisible: true, preventScroll: true }));
      const count = await changed(on, off);
      if (count < control.needs) fail(`${count} of ${Math.round(control.needs)} px`);
    };

    for (mode of Object.keys(MODES)) {
      seen = mode === "375px" ? light : new Set();
      if (mode === "light") light = seen;
      await open();
      for (;;) {
        await page.press("Tab");
        const control = await page.run((room) => window.focused(room), ROOM);
        if (!control) break;
        await check(control);
      }
    }

    // What the page's triggers open, in the last mode: a control without a ring has none in any.
    // Arrow keys move the focus in there, so the test moves it itself.
    const opened = new Set();
    await open();
    for (const trigger of await page.run(() => window.uiTests.triggers())) {
      if (!trigger.visible || trigger.disabled || trigger.open || trigger.kind === "tooltip" || opened.has(trigger.shape)) continue;
      if (opened.size) await open();
      opened.add(trigger.shape);
      const result = await page.run((id) => (window.uiTests.triggers(), window.uiTests.open(id)), trigger.id);
      if (!result.opened) continue; // the axe suite reports it
      const count = await page.run(collect);
      for (let i = 0; i < count; i++) {
        const control = await page.run((index, room) => {
          const el = window.items[index];
          el.focus({ focusVisible: true });
          return document.activeElement === el ? window.focused(room) : null;
        }, i, ROOM);
        await check(control, `${trigger.label}: `);
      }
    }
    if (problems.size) throw new Error(`No visible focus indicator on ${name}\n\n${[...problems].map(([shape, modes]) => `  ${shape}\n    ${modes.join(", ")}`).join("\n")}\n`);
  });
});
