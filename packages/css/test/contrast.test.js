// WCAG 2.2 AA in the CSS the build ships: 4.5:1 for text, 3:1 for control borders and focus rings,
// in every palette, both modes and both bundles. `npm test` builds dist/css first.
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { accentColors, baseColors, renderTheme, resolveTheme } from "../themes/themes.mjs";
import { contrastOn, readCss, resolve } from "./css-color.js";

const css = join(import.meta.dirname, "../../../dist/css");
const palettes = Object.keys(baseColors);
const modes = ["light", "dark"];
const TEXT = 4.5;
const EDGE = 3;

const bundles = {
  "Bootstrap 6": {
    ...readCss(join(css, "shadcn-bootstrap.css")),
    rings: ["primary", "secondary", "danger", "success", "warning", "info", "inverse"],
    // The theme classes set these for the element; .theme-success also changes what its fill fades to.
    hovered: (theme, { declares, declared }) => {
      const fade = ".theme-success:is(.btn-solid, .badge, .chip)";
      const fill = `var(--bs-${theme}-bg)`;
      return {
        own: {
          "--bs-theme-bg": fill,
          "--bs-chip-selected-bg": fill,
          ...(theme === "success" && declares(fade, "--sb-fill-fade") && { "--sb-fill-fade": declared(fade, "--sb-fill-fade") }),
        },
        fills: [
          [theme === "secondary" ? ".btn-solid.theme-secondary:hover" : ".btn-solid:hover", "--bs-btn-hover-bg"],
          [theme === "secondary" ? ".btn-solid.theme-secondary:active" : ".btn-solid:active", "--bs-btn-active-bg"],
          [theme === "secondary" ? "a.badge.theme-secondary:hover" : "a.badge:hover", "background-color"],
          ['.chip:is(.active, [aria-pressed=true]):where(a, button, [role=button], .combobox-control > *):where(:not(:disabled, .disabled, [aria-disabled=true])):hover', "background-color"],
        ],
      };
    },
    tints: (theme) => [`.bg-subtle-${theme}`, `.bg-muted-${theme}`],
    destructiveItem: { fill: [".menu-item.theme-danger:hover", "background-color"], text: [".menu-item.theme-danger:hover", "color"] },
    menuItems: [
      [".menu-item:focus-visible", "--accent"],
      [".menu-item.theme-danger:focus-visible", "destructive item"],
      [".menu.select-content .menu-item:focus-visible", "--accent"],
      [".menu[role=listbox] .menu-item.active", "--accent"],
      [".command-item:focus-visible", "--accent"],
    ],
    borders: [
      [".form-control", "--bs-control-border-color"],
      [".check", "--bs-check-border-color"],
      [".radio", "--bs-radio-border-color"],
      [".switch", "--bs-switch-border-color"],
      [".otp", "--bs-otp-slot-border-color"],
      [".btn-outline:not([class*=theme-])", "--bs-btn-border-color"],
      [".toggle-outline", "--bs-btn-border-color"],
    ],
  },
  "Bootstrap 5.3": {
    ...readCss(join(css, "v5/shadcn-bootstrap.css")),
    rings: ["primary", "secondary", "danger", "success", "warning", "info", "light", "dark"],
    hovered: (theme) => {
      const badge = ".badge:is(a):hover:is(.text-bg-success, .bg-success)";
      return {
        fills: [
          [`.btn-${theme}`, "--bs-btn-hover-bg"],
          [`.btn-${theme}`, "--bs-btn-active-bg"],
          ...(theme === "success" ? [[badge, "--bs-success-bg"]] : []),
        ],
      };
    },
    tints: (theme) => [`.bg-${theme}-subtle`],
    destructiveItem: { fill: [".dropdown-item.text-danger", "--bs-dropdown-link-hover-bg"], text: [".dropdown-item.text-danger:hover", "--bs-danger-fg"] },
    menuItems: [
      [".dropdown-item:focus-visible", "--accent"],
      [".dropdown-item.text-danger:focus-visible", "destructive item"],
      [".command-item:focus-visible", "--accent"],
    ],
    borders: [
      [".form-control", "border-color"],
      [".form-select", "border-color"],
      [".form-check-input", "border-color"],
      [".form-switch .form-check-input", "border-color"],
      [".btn-outline-secondary", "--bs-btn-border-color"],
      [".toggle-outline", "--bs-btn-border-color"],
    ],
  },
};

/** ratio(color, ...surfaces) for a theme file's tokens, surfaces bottom first. Names or CSS values. */
function measure(vars, mode) {
  const color = (value) => resolve(value.startsWith("--") ? `var(${value})` : value, vars, mode);
  return (value, ...surfaces) => contrastOn(surfaces.map(color), color(value));
}

const cases = Object.keys(bundles).flatMap((bundle) => palettes.flatMap((palette) => modes.map((mode) => [bundle, palette, mode])));

describe.each(cases)("%s, %s, %s", (name, palette, mode) => {
  const bundle = bundles[name];
  const vars = { ...bundle.vars, ...readCss(join(css, `themes/${palette}.css`)).vars };
  const ratio = measure(vars, mode);
  const declared = bundle.declared;
  // A component's own variables, for values that read one another.
  const scoped = (own) => measure({ ...vars, ...own }, mode);

  test("focus rings", () => {
    for (const surface of ["--background", "--card", "--popover"]) {
      expect(ratio("--bs-focus-ring-color", surface), `ring on ${surface}`).toBeGreaterThanOrEqual(EDGE);
      for (const theme of bundle.rings) {
        expect(ratio(`--bs-${theme}-focus-ring`, surface), `${theme} ring on ${surface}`).toBeGreaterThanOrEqual(EDGE);
      }
    }
    expect(ratio("--sidebar-ring", "--sidebar"), "sidebar ring").toBeGreaterThanOrEqual(EDGE);
  });

  test("the focused item of a menu", () => {
    // The outline shorthand holds the color last.
    const ring = (selector) => declared(selector, "outline").replace(/^2px solid /, "");
    for (const [selector, name] of bundle.menuItems) {
      const fill = name === "destructive item" ? declared(...bundle.destructiveItem.fill) : name;
      for (const surface of ["--popover", "--background"]) {
        expect(ratio(ring(selector), surface), `${selector} on ${surface}`).toBeGreaterThanOrEqual(EDGE);
        expect(ratio(ring(selector), surface, fill), `${selector} on its fill, ${surface}`).toBeGreaterThanOrEqual(EDGE);
      }
    }
  });

  test("control borders", () => {
    for (const [selector, prop] of bundle.borders) {
      for (const surface of ["--background", "--card", "--popover"]) {
        expect(ratio(declared(selector, prop), surface), `${selector} on ${surface}`).toBeGreaterThanOrEqual(EDGE);
      }
    }
  });

  test("muted text", () => {
    for (const surface of ["--background", "--card", "--popover", "--muted", "--accent", "--bs-bg-1"]) {
      expect(ratio("--muted-foreground", surface), `on ${surface}`).toBeGreaterThanOrEqual(TEXT);
    }
  });

  test("solid fills and their text", () => {
    for (const surface of ["--background", "--card"]) {
      for (const theme of bundle.rings) {
        expect(ratio(`--bs-${theme}-contrast`, surface, `--bs-${theme}-bg`), `${theme} on ${surface}`).toBeGreaterThanOrEqual(TEXT);
      }
      const bubble = { fill: declared(".bubble-destructive", "--sb-bubble-bg"), text: declared(".bubble-destructive", "--sb-bubble-color") };
      expect(ratio(bubble.text, surface, bubble.fill), `destructive bubble on ${surface}`).toBeGreaterThanOrEqual(TEXT);
    }
  });

  test("solid fills on hover and while pressed", () => {
    for (const theme of bundle.rings) {
      const { own = {}, fills } = bundle.hovered(theme, bundle);
      const hovered = scoped(own);
      for (const [selector, prop] of fills) {
        for (const surface of ["--background", "--card", "--popover"]) {
          expect(hovered(`--bs-${theme}-contrast`, surface, declared(selector, prop)), `${theme}, ${selector} on ${surface}`).toBeGreaterThanOrEqual(TEXT);
        }
      }
    }
  });

  test("text on tinted component surfaces", () => {
    const error = { bg: declared(".attachment-error", "--sb-attachment-bg"), text: declared(".attachment-error", "--sb-attachment-color") };
    expect(ratio(error.text, "--background", error.bg), "failed attachment").toBeGreaterThanOrEqual(TEXT);

    // The highlighted destructive item of a menu.
    const { fill, text } = bundle.destructiveItem;
    expect(ratio(declared(...text), "--popover", declared(...fill)), "destructive menu item").toBeGreaterThanOrEqual(TEXT);

    // Status colors on their own tints: .theme-subtle, .badge-subtle, .btn-subtle, themed alerts, chips,
    // list items, .bg-subtle-danger.fg-danger. The text is the theme's color, or what the tint makes it.
    for (const theme of ["danger", "success", "warning", "info"]) {
      const onTint = (utility) => {
        const color = `--bs-${theme}-fg`;
        return bundle.declares(utility, color) ? declared(utility, color) : color;
      };
      const [subtle, muted] = bundle.tints(theme);
      expect(ratio(onTint(subtle), "--background", `--bs-${theme}-bg-subtle`), `${theme} text on ${subtle}`).toBeGreaterThanOrEqual(TEXT);
      if (muted) expect(ratio(onTint(muted), "--background", `--bs-${theme}-bg-muted`), `${theme} text on ${muted}`).toBeGreaterThanOrEqual(TEXT);
      for (const step of ["subtle", "muted"]) {
        expect(ratio(`--bs-${theme}-fg-emphasis`, "--background", `--bs-${theme}-bg-${step}`), `${theme} emphasis text on its ${step} tint`).toBeGreaterThanOrEqual(TEXT);
      }
    }

    const choice = (state) => declared(".questionnaire", `--sb-questionnaire-choice-${state}`);
    for (const state of ["bg", "hover-bg"]) {
      expect(ratio("--muted-foreground", "--background", choice(state)), `questionnaire ${state}`).toBeGreaterThanOrEqual(TEXT);
    }
    expect(ratio("--bs-fg-2", "--background", choice("checked-bg")), "questionnaire checked").toBeGreaterThanOrEqual(TEXT);

    const trace = scoped({ "--sb-trace-color": declared(".trace", "--sb-trace-color") });
    expect(trace(declared(".trace", "--sb-trace-description-color"), "--background"), "trace description").toBeGreaterThanOrEqual(TEXT);
  });

  test("labels inside chart bars and sectors", () => {
    // White or black, on either side of one lightness: read it from the shipped rule.
    const [, threshold] = declared(".chart-label-inside", "--_on-series").match(/\(([\d.]+) - l\)/);
    for (const series of [1, 2, 3, 4, 5]) {
      const [lightness] = resolve(`var(--chart-${series})`, vars, mode).lab;
      const label = lightness < Number(threshold) ? "oklch(1 0 0)" : "oklch(0 0 0)";
      expect(ratio(label, `--chart-${series}`), `chart-${series}`).toBeGreaterThanOrEqual(TEXT);
    }
  });

  test("prefers-contrast: more", () => {
    // Someone's own request for contrast also wins over a theme with shadcn/ui's lighter ring.
    const { tokens, ringOpacity, menuRingOpacity } = resolveTheme({ base: palette, contrast: "shadcn" });
    const shadcn = Object.fromEntries(Object.entries(tokens).map(([token, [light, dark]]) => [`--${token}`, `light-dark(${light}, ${dark})`]));
    const asked = measure({ ...vars, ...shadcn, "--sb-ring-opacity": ringOpacity, "--sb-menu-ring-opacity": menuRingOpacity, ...bundle.contrastMore }, mode);
    const menu = declared(bundle.menuItems[0][0], "outline").replace(/^2px solid /, "");
    for (const surface of ["--background", "--card", "--popover"]) {
      expect(asked("--bs-focus-ring-color", surface), `ring on ${surface}`).toBeGreaterThanOrEqual(EDGE);
      expect(asked(menu, surface), `menu ring on ${surface}`).toBeGreaterThanOrEqual(EDGE);
    }
    expect(asked(menu, "--accent"), "menu ring on its fill").toBeGreaterThanOrEqual(EDGE);
    expect(asked("--sidebar-ring", "--sidebar"), "sidebar ring").toBeGreaterThanOrEqual(EDGE);

    const more = measure({ ...vars, ...bundle.contrastMore }, mode);
    for (const surface of ["--background", "--card"]) {
      expect(more("--border", surface), `border on ${surface}`).toBeGreaterThanOrEqual(EDGE);
      expect(more("--input", surface), `input on ${surface}`).toBeGreaterThan(ratio("--input", surface));
      expect(more("--muted-foreground", surface), `muted text on ${surface}`).toBeGreaterThanOrEqual(7);
    }
  });
});

// Published values, so a slip in the color maths can't hide a failure above.
test("the color maths agrees with known contrast ratios", () => {
  const on = (surface, color) => contrastOn([resolve(surface, {}, "light")], resolve(color, {}, "light"));
  const [white, black] = ["oklch(1 0 0)", "oklch(0 0 0)"];
  expect(on(white, black)).toBeCloseTo(21, 2);
  expect(on(white, white)).toBe(1);
  // sRGB red, lime, blue and #767676, the lightest gray that reaches 4.5:1 on white.
  expect(on(white, "oklch(0.62796 0.25768 29.234)")).toBeCloseTo(4, 1);
  expect(on(white, "oklch(0.86644 0.29483 142.495)")).toBeCloseTo(1.37, 1);
  expect(on(white, "oklch(0.45201 0.31321 264.052)")).toBeCloseTo(8.59, 1);
  expect(on(white, "oklch(0.56552 0 0)")).toBeCloseTo(4.54, 1);
  // Half-transparent black over white is #808080 (rgb blending, not linear light).
  expect(on(white, "color-mix(in oklch, oklch(0 0 0) 50%, transparent)")).toBeCloseTo(3.98, 1);
});

// The theme generator's themes, from the functions it calls.
const HEXES = ["#000000", "#ffffff", "#808080", "#ff0000", "#00ff00", "#0000ff", "#ffff00", "#00ffff", "#ff00ff", "#64748b", "#4f46e5", "#facc15", "#1e1b4b", "#fef3c7", "#7c2d12", "#a3e635"];

function themeRatios(theme) {
  const { tokens, ringOpacity } = resolveTheme(theme);
  const vars = Object.fromEntries(Object.entries(tokens).map(([name, [light, dark]]) => [`--${name}`, `light-dark(${light}, ${dark})`]));
  const ring = `color-mix(in oklch, var(--ring) ${ringOpacity}, transparent)`;
  return modes.map((mode) => ({ mode, ratio: measure(vars, mode), ring }));
}

const menuRing = readCss(join(css, "shadcn-bootstrap.css")).declared(".menu-item:focus-visible", "outline").replace(/^2px solid /, "");

function expectRing(theme) {
  for (const { mode, ratio, ring } of themeRatios(theme)) {
    for (const surface of ["--popover", "--accent"]) {
      expect(ratio(menuRing, surface), `${JSON.stringify(theme)} ${mode} menu ring on ${surface}`).toBeGreaterThanOrEqual(EDGE);
    }
    for (const surface of ["--background", "--card"]) {
      expect(ratio(ring, surface), `${JSON.stringify(theme)} ${mode} ring on ${surface}`).toBeGreaterThanOrEqual(EDGE);
    }
    expect(ratio("--sidebar-ring", "--sidebar"), `${JSON.stringify(theme)} ${mode} sidebar ring`).toBeGreaterThanOrEqual(EDGE);
  }
}

describe("theme generator", () => {
  test.each(Object.keys(accentColors))("%s accent: the ring on every base color", (accent) => {
    for (const base of palettes) expectRing({ base, accent });
  });

  test("an accent keeps its own ring only where it reaches 3:1", () => {
    const { tokens } = resolveTheme({ accent: "yellow" });
    expect(tokens.ring[0]).toBe(resolveTheme().tokens.ring[0]);
    expect(tokens.ring[1]).toBe(tokens.primary[1]);
    expect(resolveTheme({ accent: "blue" }).tokens.ring).toEqual(accentColors.blue.light.slice(0, 1).concat(accentColors.blue.dark[0]));
  });

  test.each(HEXES)("custom accent %s", (accent) => {
    for (const base of [...palettes, "#7c2d12"]) expectRing({ base, accent });
  });

  test.each(HEXES)("custom base %s", (base) => {
    expectRing({ base });
    for (const { mode, ratio } of themeRatios({ base })) {
      for (const surface of ["--background", "--card"]) expect(ratio("--input", surface), `${mode} input on ${surface}`).toBeGreaterThanOrEqual(EDGE);
      for (const surface of ["--background", "--card", "--muted"]) {
        expect(ratio("--muted-foreground", surface), `${mode} muted text on ${surface}`).toBeGreaterThanOrEqual(TEXT);
      }
    }
  });

  test("contrast: shadcn keeps shadcn/ui's ring, input border and muted text", () => {
    const aa = resolveTheme().tokens;
    const { tokens, ringOpacity } = resolveTheme({ contrast: "shadcn" });
    const changed = Object.keys(tokens).filter((name) => String(tokens[name]) !== String(aa[name]));
    expect(changed).toEqual(["muted-foreground", "input", "ring", "sidebar-ring"]);
    expect(tokens["muted-foreground"][0]).toBe("oklch(0.552 0.016 285.938)");
    expect(tokens.input).toEqual(["oklch(0.92 0.004 286.32)", "oklch(1 0 0 / 15%)"]);
    expect(tokens.ring).toEqual(["oklch(0.705 0.015 286.067)", "oklch(0.552 0.016 285.938)"]);
    expect(ringOpacity).toBe("50%");
    expect(renderTheme({ contrast: "shadcn" })).toContain("--sb-ring-opacity: 50%;");
    expect(renderTheme({ contrast: "shadcn" })).toContain("--sb-menu-ring-opacity: 0%;");
  });

  test("an unknown contrast is an error", () => {
    expect(() => resolveTheme({ contrast: "high" })).toThrow('Unknown contrast "high"');
  });
});
