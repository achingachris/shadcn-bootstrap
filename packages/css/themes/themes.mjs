// Single source of truth for shadcn-bootstrap design tokens.
//
// Used by scripts/build-css.mjs (to write dist/css/tokens.css and dist/css/themes/*.css)
// and by the docs site's theme generator, so the generator's output is byte-for-byte
// what the build ships. Pure ESM with no imports: safe to load in Node and the browser.
//
// Values follow shadcn/ui's oklch palettes (MIT). Every color token is emitted as
// light-dark(<light>, <dark>), so it follows Bootstrap 6's color-scheme switching
// (prefers-color-scheme, or [data-bs-theme="light|dark"] on any ancestor).

export const LAYER_ORDER =
  "@layer colors, config, root, reboot, layout, content, forms, components, custom, helpers, utilities;";

// `base` and `accent` take a name from baseColors / accentColors or a hex color ("#4f46e5").
// `font` is null (the default stack) or { family, category } for the family that leads --font-sans.
// `contrast` is a name from contrastModes.
export const DEFAULT_THEME = { base: "zinc", accent: "default", radius: 0.625, font: null, contrast: "aa" };

// "aa" meets WCAG 2.2 AA: 4.5:1 for muted text on muted surfaces, 3:1 for input borders and focus
// rings. "shadcn" keeps shadcn/ui's own, lighter values for those three, which don't.
export const contrastModes = {
  aa: { label: "WCAG AA" },
  shadcn: { label: "shadcn/ui" },
};

const WHITE = "oklch(1 0 0)";
const NEAR_WHITE = "oklch(0.985 0 0)";

// Per base color: the handful of shadcn values that differ between palettes.
// Everything else is derived in buildBase() the same way shadcn's themes are built.
// The values are shadcn/ui's; aaSeeds() darkens the three that miss WCAG AA.
const BASE_SEEDS = {
  zinc: {
    label: "Zinc",
    fg: "oklch(0.141 0.005 285.823)",
    primary: "oklch(0.21 0.006 285.885)",
    secondary: "oklch(0.967 0.001 286.375)",
    mutedFg: "oklch(0.552 0.016 285.938)",
    border: "oklch(0.92 0.004 286.32)",
    ring: "oklch(0.705 0.015 286.067)",
    secondaryDark: "oklch(0.274 0.006 286.033)",
    fgDark: NEAR_WHITE,
  },
  slate: {
    label: "Slate",
    fg: "oklch(0.129 0.042 264.695)",
    primary: "oklch(0.208 0.042 265.755)",
    secondary: "oklch(0.968 0.007 247.896)",
    mutedFg: "oklch(0.554 0.046 257.417)",
    border: "oklch(0.929 0.013 255.508)",
    ring: "oklch(0.704 0.04 256.788)",
    secondaryDark: "oklch(0.279 0.041 260.031)",
    fgDark: "oklch(0.984 0.003 247.858)",
  },
  stone: {
    label: "Stone",
    fg: "oklch(0.147 0.004 49.25)",
    primary: "oklch(0.216 0.006 56.043)",
    secondary: "oklch(0.97 0.001 106.424)",
    mutedFg: "oklch(0.553 0.013 58.071)",
    border: "oklch(0.923 0.003 48.717)",
    ring: "oklch(0.709 0.01 56.259)",
    secondaryDark: "oklch(0.268 0.007 34.298)",
    fgDark: "oklch(0.985 0.001 106.423)",
  },
  neutral: {
    label: "Neutral",
    fg: "oklch(0.145 0 0)",
    primary: "oklch(0.205 0 0)",
    secondary: "oklch(0.97 0 0)",
    mutedFg: "oklch(0.556 0 0)",
    border: "oklch(0.922 0 0)",
    ring: "oklch(0.708 0 0)",
    secondaryDark: "oklch(0.269 0 0)",
    fgDark: NEAR_WHITE,
  },
  gray: {
    label: "Gray",
    fg: "oklch(0.13 0.028 261.692)",
    primary: "oklch(0.21 0.034 264.665)",
    secondary: "oklch(0.967 0.003 264.542)",
    mutedFg: "oklch(0.551 0.027 264.364)",
    border: "oklch(0.928 0.006 264.531)",
    ring: "oklch(0.707 0.022 261.325)",
    secondaryDark: "oklch(0.278 0.033 256.848)",
    fgDark: "oklch(0.985 0.002 247.839)",
  },
};

/** "oklch(0.552 0.016 285.938)" -> [0.552, 0.016, 285.938]. An alpha part is dropped. */
export const parseOklch = (color) => color.match(/[\d.]+/g).slice(0, 3).map(Number);

const withLightness = (color, lightness) => {
  const [, chroma, hue] = parseOklch(color);
  return `oklch(${lightness} ${chroma} ${hue})`;
};

// What `contrast: "aa"` changes, at the palette's own chroma and hue. `focus` and `input` are seeds
// of their own: shadcn/ui's ring doubles as the dark muted text, and its light input as the border.
// White at 34% would do for the dark input on zinc, but not on slate and gray (2.97:1).
const aaSeeds = (s) => ({
  mutedFg: withLightness(s.mutedFg, s.aaMuted ?? 0.54),
  focus: [withLightness(s.ring, 0.64), withLightness(s.ring, 0.64)],
  input: [withLightness(s.border, 0.66), "oklch(1 0 0 / 36%)"],
});

const shadcnSeeds = (s) => ({
  mutedFg: s.mutedFg,
  focus: [s.ring, s.mutedFg],
  input: [s.border, "oklch(1 0 0 / 15%)"],
});

// Status colors (not in shadcn/ui, which only has destructive): Tailwind's green, amber and
// sky, the same for every base color. The bridge maps them onto Bootstrap's success, warning
// and info themes. Like --destructive, each one is a solid fill under its -foreground token,
// and success and info also read as text on --background (WCAG AA in both modes). Amber is
// too light for text on white, so the bridge darkens warning's text color in light mode.
const STATUS_TOKENS = {
  success: ["oklch(0.527 0.154 150.069)", "oklch(0.723 0.219 149.579)"], // green-700, green-500
  "success-foreground": ["oklch(0.982 0.018 155.826)", "oklch(0.266 0.065 152.934)"], // green-50, green-950
  warning: ["oklch(0.769 0.188 70.08)", "oklch(0.828 0.189 84.429)"], // amber-500, amber-400
  "warning-foreground": ["oklch(0.279 0.077 45.635)", "oklch(0.279 0.077 45.635)"], // amber-950
  info: ["oklch(0.5 0.134 242.749)", "oklch(0.746 0.16 232.661)"], // sky-700, sky-400
  "info-foreground": ["oklch(0.977 0.013 236.62)", "oklch(0.293 0.066 243.157)"], // sky-50, sky-950
};

function buildBase(s, contrastMode = DEFAULT_THEME.contrast) {
  const { mutedFg, focus, input } = contrastMode === "shadcn" ? shadcnSeeds(s) : aaSeeds(s);
  // [light, dark] pairs, in shadcn's token order.
  return {
    background: [WHITE, s.fg],
    foreground: [s.fg, s.fgDark],
    card: [WHITE, s.primary],
    "card-foreground": [s.fg, s.fgDark],
    popover: [WHITE, s.primary],
    "popover-foreground": [s.fg, s.fgDark],
    primary: [s.primary, s.border],
    "primary-foreground": [NEAR_WHITE, s.primary],
    secondary: [s.secondary, s.secondaryDark],
    "secondary-foreground": [s.primary, s.fgDark],
    muted: [s.secondary, s.secondaryDark],
    "muted-foreground": [mutedFg, s.ring],
    accent: [s.secondary, s.secondaryDark],
    "accent-foreground": [s.primary, s.fgDark],
    destructive: ["oklch(0.577 0.245 27.325)", "oklch(0.704 0.191 22.216)"],
    "destructive-foreground": [WHITE, WHITE],
    ...STATUS_TOKENS,
    border: [s.border, "oklch(1 0 0 / 10%)"],
    input,
    ring: focus,
    "chart-1": ["oklch(0.646 0.222 41.116)", "oklch(0.488 0.243 264.376)"],
    "chart-2": ["oklch(0.6 0.118 184.704)", "oklch(0.696 0.17 162.48)"],
    "chart-3": ["oklch(0.398 0.07 227.392)", "oklch(0.769 0.188 70.08)"],
    "chart-4": ["oklch(0.828 0.189 84.429)", "oklch(0.627 0.265 303.9)"],
    "chart-5": ["oklch(0.769 0.188 70.08)", "oklch(0.645 0.246 16.439)"],
    sidebar: [NEAR_WHITE, s.primary],
    "sidebar-foreground": [s.fg, s.fgDark],
    "sidebar-primary": [s.primary, "oklch(0.488 0.243 264.376)"],
    "sidebar-primary-foreground": [NEAR_WHITE, NEAR_WHITE],
    "sidebar-accent": [s.secondary, s.secondaryDark],
    "sidebar-accent-foreground": [s.primary, s.fgDark],
    "sidebar-border": [s.border, "oklch(1 0 0 / 10%)"],
    "sidebar-ring": focus,
  };
}

export const baseColors = Object.fromEntries(
  Object.entries(BASE_SEEDS).map(([name, seed]) => [name, { label: seed.label, tokens: buildBase(seed) }]),
);

// Accent colors replace primary (and the ring / sidebar primary that follow it; see accentRing()).
// "default" keeps the base color's near-black / near-white primary.
export const accentColors = {
  default: { label: "Default", light: null, dark: null },
  blue: {
    label: "Blue",
    light: ["oklch(0.546 0.245 262.881)", "oklch(0.97 0.014 254.604)"],
    dark: ["oklch(0.623 0.214 259.815)", "oklch(0.97 0.014 254.604)"],
  },
  green: {
    label: "Green",
    light: ["oklch(0.627 0.194 149.214)", "oklch(0.982 0.018 155.826)"],
    dark: ["oklch(0.723 0.219 149.579)", "oklch(0.266 0.065 152.934)"],
  },
  orange: {
    label: "Orange",
    light: ["oklch(0.646 0.222 41.116)", "oklch(0.98 0.016 73.684)"],
    dark: ["oklch(0.705 0.213 47.604)", "oklch(0.98 0.016 73.684)"],
  },
  red: {
    label: "Red",
    light: ["oklch(0.577 0.245 27.325)", "oklch(0.971 0.013 17.38)"],
    dark: ["oklch(0.637 0.237 25.331)", "oklch(0.971 0.013 17.38)"],
  },
  rose: {
    label: "Rose",
    light: ["oklch(0.586 0.253 17.585)", "oklch(0.969 0.015 12.422)"],
    dark: ["oklch(0.645 0.246 16.439)", "oklch(0.969 0.015 12.422)"],
  },
  violet: {
    label: "Violet",
    light: ["oklch(0.541 0.281 293.009)", "oklch(0.969 0.016 293.756)"],
    dark: ["oklch(0.606 0.25 292.717)", "oklch(0.969 0.016 293.756)"],
  },
  yellow: {
    label: "Yellow",
    light: ["oklch(0.852 0.199 91.936)", "oklch(0.421 0.095 57.708)"],
    dark: ["oklch(0.795 0.184 86.047)", "oklch(0.421 0.095 57.708)"],
  },
};

export const radii = [0, 0.3, 0.5, 0.625, 0.75, 1];

// Fonts are tokens like the colors: the bridge maps --font-sans and --font-mono onto
// Bootstrap's --bs-body-font-family and --bs-font-mono. Neither stack loads a font file;
// the page does that (a Google Fonts <link>, @font-face, next/font…).
const SANS_FALLBACK =
  '-apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"';
const SERIF_FALLBACK = 'ui-serif, georgia, cambria, "Times New Roman", times, serif';
const MONO_FALLBACK = 'ui-monospace, "SF Mono", sfmono-regular, menlo, monaco, consolas, monospace';

export const fonts = {
  sans: `"Geist", "Inter", ${SANS_FALLBACK}`,
  mono: `"Geist Mono", ${MONO_FALLBACK}`,
};

/** A font family name that is safe inside a quoted CSS string and a comment. */
export function fontName(font) {
  const family = font && typeof font === "object" ? font.family : font;
  return String(family ?? "").replace(/["'\\;{}<>*/\n\r]/g, "").trim();
}

/** --font-sans for a theme font: the family, then the system stack of its category. */
export function fontStack(font) {
  const name = fontName(font);
  if (!name) return fonts.sans;
  const category = font && typeof font === "object" ? font.category : "sans-serif";
  const fallback = category === "serif" ? SERIF_FALLBACK : category === "monospace" ? MONO_FALLBACK : SANS_FALLBACK;
  return `"${name}", ${fallback}`;
}

// Custom colors. A hex value is converted to oklch (Björn Ottosson's OKLab matrices), then
// spread over the same steps the named palettes use.
const HEX = /^#?(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

export function isHex(value) {
  return typeof value === "string" && HEX.test(value.trim());
}

/** "#4f46e5" -> [lightness 0-1, chroma, hue in degrees]. */
export function hexToOklch(hex) {
  let h = hex.trim().replace("#", "");
  if (h.length === 3) h = [...h].map((ch) => ch + ch).join("");
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const lightness = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const hue = (Math.atan2(bb, a) * 180) / Math.PI;
  return [lightness, Math.hypot(a, bb), hue < 0 ? hue + 360 : hue];
}

const round = (v) => +v.toFixed(3);
const oklch = (l, c, h) => (c < 0.0005 ? `oklch(${round(l)} 0 0)` : `oklch(${round(l)} ${round(c)} ${round(h)})`);

/**
 * A base color from one hex value: neutrals tinted with its hue. The value plays the part of
 * the palette's 500 step (zinc-500, slate-500), so its chroma is capped at slate's.
 */
export function customBase(hex, contrastMode) {
  const [, chroma, hue] = hexToOklch(hex);
  const tint = Math.min(chroma, 0.05);
  const step = (l, ratio) => oklch(l, tint * ratio, hue);
  return {
    label: "Custom",
    tokens: buildBase(
      {
        fg: step(0.14, 0.9),
        primary: step(0.21, 0.9),
        secondary: step(0.967, 0.15),
        mutedFg: step(0.553, 1),
        border: step(0.925, 0.28),
        ring: step(0.706, 0.87),
        secondaryDark: step(0.275, 0.89),
        fgDark: step(0.985, 0.065),
        aaMuted: 0.535, // at 0.54, muted text on a teal or cyan base is a hair under 4.5:1
      },
      contrastMode,
    ),
  };
}

/** An OKLab color as linear-light [r, g, b], clipped to sRGB. */
export function oklabToLinear(l, a, b) {
  const lc = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const mc = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const sc = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * lc - 3.3077115913 * mc + 0.2309699292 * sc,
    -1.2684380046 * lc + 2.6097574011 * mc - 0.3413193965 * sc,
    -0.0041960863 * lc - 0.7034186147 * mc + 1.707614701 * sc,
  ].map((v) => Math.min(Math.max(v, 0), 1));
}

/** WCAG contrast ratio between two linear-light [r, g, b] colors. */
export function linearContrast(one, two) {
  const [hi, lo] = [one, two].map(([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b).sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** WCAG contrast ratio between two oklch colors ([l, c, h] each). */
export function contrast(one, two) {
  const linear = ([l, c, h]) => oklabToLinear(l, c * Math.cos((h * Math.PI) / 180), c * Math.sin((h * Math.PI) / 180));
  return linearContrast(linear(one), linear(two));
}

/**
 * An accent from one hex value: the color itself in light mode, lifted for dark mode (dark
 * values stay as dark surfaces need them). Each gets the foreground with the higher contrast
 * ratio against it: a near-white or a near-black, both tinted with the accent's hue. A
 * lightness cutoff would not do: periwinkle and mid greens are light enough to wash out white
 * text well below it.
 */
export function customAccent(hex) {
  const [l, c, h] = hexToOklch(hex);
  const darkL = l >= 0.8 ? l : Math.min(Math.max(l + 0.07, 0.55), 0.8);
  const light = [0.975, Math.min(c, 0.016), h];
  const dark = [0.16, Math.min(c, 0.05), h];
  const on = (lightness) => {
    const accent = [lightness, c, h];
    return oklch(...(contrast(accent, dark) > contrast(accent, light) ? dark : light));
  };
  return { label: "Custom", light: [oklch(l, c, h), on(l)], dark: [oklch(darkL, c, h), on(darkL)] };
}

/**
 * The accent as a focus ring, per mode, or the base color's own ring where the accent is under
 * 3:1 on the page, a card or the sidebar (yellow in light mode, a dark custom accent on a card).
 */
function accentRing(accent, tokens) {
  return [0, 1].map((mode) => {
    const visible = ["background", "card", "sidebar"].every((surface) => contrast(parseOklch(accent[mode]), parseOklch(tokens[surface][mode])) >= 3);
    return visible ? accent[mode] : tokens.ring[mode];
  });
}

/** Resolve a theme to { tokenName: [light, dark] } plus radius, font stacks and ring opacities. */
export function resolveTheme({
  base = DEFAULT_THEME.base,
  accent = DEFAULT_THEME.accent,
  radius = DEFAULT_THEME.radius,
  font = DEFAULT_THEME.font,
  contrast: contrastMode = DEFAULT_THEME.contrast,
} = {}) {
  if (!Object.hasOwn(contrastModes, contrastMode)) throw new Error(`Unknown contrast "${contrastMode}"`);
  const baseTokens = Object.hasOwn(BASE_SEEDS, base)
    ? buildBase(BASE_SEEDS[base], contrastMode)
    : isHex(base)
      ? customBase(base, contrastMode).tokens
      : null;
  if (!baseTokens) throw new Error(`Unknown base color "${base}"`);
  const accentTheme = Object.hasOwn(accentColors, accent) ? accentColors[accent] : isHex(accent) ? customAccent(accent) : null;
  if (!accentTheme) throw new Error(`Unknown accent color "${accent}"`);

  const tokens = { ...baseTokens };
  if (accentTheme.light) {
    const [lp, lpf] = accentTheme.light;
    const [dp, dpf] = accentTheme.dark;
    tokens.primary = [lp, dp];
    tokens["primary-foreground"] = [lpf, dpf];
    tokens.ring = contrastMode === "shadcn" ? [lp, dp] : accentRing([lp, dp], tokens);
    tokens["sidebar-primary"] = [lp, dp];
    tokens["sidebar-primary-foreground"] = [lpf, dpf];
    tokens["sidebar-ring"] = tokens.ring;
  }
  // shadcn/ui draws its rings at half strength. The bridge reads this for every focus ring.
  const ringOpacity = contrastMode === "shadcn" ? "50%" : "100%";
  // The focused item of a menu has a ring too, where shadcn/ui only fills it.
  const menuRingOpacity = contrastMode === "shadcn" ? "0%" : "100%";
  return { tokens, radius, fonts: { sans: fontStack(font), mono: fonts.mono }, ringOpacity, menuRingOpacity };
}

/**
 * Render a theme as CSS.
 * @param {object} theme  { base, accent, radius, font, contrast }
 * @param {object} opts   selector (default ":root"), layer (wrap in @layer custom), header (comment)
 */
export function renderTheme(theme = DEFAULT_THEME, { selector = ":root", layer = true, header = true } = {}) {
  const { tokens, radius, fonts: stacks, ringOpacity, menuRingOpacity } = resolveTheme(theme);
  const t = { ...DEFAULT_THEME, ...theme };
  const indent = layer ? "    " : "  ";
  const lines = [
    `${indent}--radius: ${radius}rem;`,
    `${indent}--font-sans: ${stacks.sans};`,
    `${indent}--font-mono: ${stacks.mono};`,
    `${indent}--sb-ring-opacity: ${ringOpacity};`,
    `${indent}--sb-menu-ring-opacity: ${menuRingOpacity};`,
  ];
  for (const [name, [light, dark]] of Object.entries(tokens)) {
    lines.push(`${indent}--${name}: ${light === dark ? light : `light-dark(${light}, ${dark})`};`);
  }
  const block = `${layer ? "  " : ""}${selector} {\n${lines.join("\n")}\n${layer ? "  " : ""}}`;
  const font = fontName(t.font);
  const head = header
    ? `/* shadcn-bootstrap theme: base=${t.base} accent=${t.accent} radius=${t.radius}rem${font ? ` font=${font}` : ""}${t.contrast === DEFAULT_THEME.contrast ? "" : ` contrast=${t.contrast}`} */\n`
    : "";
  return layer ? `${head}${LAYER_ORDER}\n\n@layer custom {\n${block}\n}\n` : `${head}${block}\n`;
}
