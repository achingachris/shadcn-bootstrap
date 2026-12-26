// Turns a shadcn/ui theme (light values in :root, dark ones in .dark) into shadcn-bootstrap's
// tokens, one light-dark() value each. The CSS parser below reads only what a theme file needs:
// rules, nested rules and at-rules, custom properties, strings and comments.
import { CliError } from "./util.js";

/** The index after a string that starts at `i`, or the end of the text when it isn't closed. */
function skipString(css, i) {
  const quote = css[i++];
  while (i < css.length && css[i] !== quote) i += css[i] === "\\" ? 2 : 1;
  return i + 1;
}

/** Drops comments (each becomes a space) and leaves strings alone. Line breaks stay, for line numbers. */
function stripComments(css) {
  let out = "";
  for (let i = 0; i < css.length; ) {
    if (css[i] === '"' || css[i] === "'") {
      const end = skipString(css, i);
      out += css.slice(i, end);
      i = end;
    } else if (css.startsWith("/*", i)) {
      const end = css.indexOf("*/", i + 2);
      if (end < 0) throw new CliError(`a comment on line ${lineAt(css, i)} is never closed`);
      out += " " + css.slice(i, end).replace(/[^\n]/g, "");
      i = end + 2;
    } else out += css[i++];
  }
  return out;
}

const lineAt = (css, i) => css.slice(0, i).split("\n").length;

const CLOSES = { "(": ")", "[": "]", "{": "}" };

/**
 * Parses CSS into nodes: `{ prop, value }` for a custom property and `{ prelude, nodes }` for a
 * rule or an at-rule with a block. Other declarations and statements (@import …;) are dropped.
 */
export function parseCss(source) {
  const css = stripComments(source);
  let i = 0;

  /** Reads up to one of `stops` that isn't inside a string or brackets. In a value, {} nest too. */
  function readUntil(stops, braces) {
    const start = i;
    const open = [];
    for (; i < css.length; i++) {
      const c = css[i];
      if (c === "\\") i++;
      else if (c === '"' || c === "'") i = skipString(css, i) - 1;
      else if (!open.length && stops.includes(c)) break;
      else if (c === "(" || c === "[" || (braces && c === "{")) open.push(CLOSES[c]);
      else if (c === open.at(-1)) open.pop();
    }
    if (open.length) throw new CliError(`a "${Object.keys(CLOSES).find((k) => CLOSES[k] === open.at(-1))}" after line ${lineAt(css, start)} is never closed`);
    return css.slice(start, i).trim();
  }

  function block(openedAt) {
    const nodes = [];
    for (;;) {
      while (i < css.length && /[\s;]/.test(css[i])) i++;
      if (i >= css.length) {
        if (openedAt >= 0) throw new CliError(`the block on line ${lineAt(css, openedAt)} is never closed`);
        return nodes;
      }
      if (css[i] === "}") {
        if (openedAt < 0) throw new CliError(`line ${lineAt(css, i)} has a "}" that closes nothing`);
        i++;
        return nodes;
      }
      const start = i;
      const custom = css.slice(i).match(/^(--[^\s:;{}]+)\s*:/);
      if (custom) {
        i += custom[0].length;
        nodes.push({ prop: custom[1], value: readUntil(";}", true).replace(/\s*!\s*important$/i, "").replace(/\s+/g, " ") });
        continue;
      }
      const prelude = readUntil(";{}", false);
      if (css[i] === "{") {
        i++;
        nodes.push({ prelude, nodes: block(start) });
      }
    }
  }
  return block(-1);
}

/** Splits at commas that aren't inside brackets: a selector list, or a function's arguments. */
function splitCommas(text) {
  const parts = [""];
  let depth = 0;
  for (const c of text) {
    if ("([".includes(c)) depth++;
    else if (")]".includes(c)) depth--;
    if (c === "," && !depth) parts.push("");
    else parts[parts.length - 1] += c;
  }
  return parts.map((p) => p.trim());
}

// What themes write for the page and for its dark mode, with quotes and spaces taken out.
const ATTRIBUTE = String.raw`\[data-(?:bs-)?(?:theme|mode|color-scheme)=`;
const PAGE = /^(?::root|html|:host)$/;
const LIGHT = new RegExp(String.raw`^(?::root|html|:host)?(?:\.light|${ATTRIBUTE}light\])$`);
const DARK = new RegExp(String.raw`^(?::root|html|:host|&)?(?:\.dark|${ATTRIBUTE}dark\]|:is\(\.dark\))(?::root|&)?$`);

/** The modes a selector list sets values for: "light", "dark", both or none. */
function modesOf(prelude) {
  const modes = new Set();
  for (const part of splitCommas(prelude)) {
    const selector = part.replace(/["'\s]/g, "");
    if (PAGE.test(selector) || LIGHT.test(selector)) modes.add("light");
    else if (DARK.test(selector)) modes.add("dark");
  }
  return modes;
}

/** Collects the custom properties of :root and .dark, wherever they are nested. */
function collect(nodes, themes, modes = new Set()) {
  for (const node of nodes) {
    if (node.prop) {
      for (const mode of modes) if (node.value) themes[mode].set(node.prop, node.value);
    } else if (node.prelude.startsWith("@")) {
      const name = node.prelude.match(/^@([\w-]+)/)?.[1].toLowerCase();
      if (name === "layer") collect(node.nodes, themes, modes);
      else if (name === "media" && /^@media\s*\(\s*prefers-color-scheme\s*:\s*(dark|light)\s*\)$/i.test(node.prelude)) {
        // Inside it, :root is the page in that mode.
        const mode = /dark\s*\)$/i.test(node.prelude) ? "dark" : "light";
        const inner = { light: new Map(), dark: new Map() };
        collect(node.nodes, inner, modes);
        for (const from of ["light", "dark"]) for (const [prop, value] of inner[from]) themes[mode].set(prop, value);
      } else if (["media", "supports", "container"].includes(name)) {
        const inner = { light: new Map(), dark: new Map() };
        collect(node.nodes, inner, modes);
        if (inner.light.size || inner.dark.size) themes.skipped.push(node.prelude.replace(/\s+/g, " "));
      }
      // @theme, @theme inline, @utility, @keyframes: Tailwind's, or nothing to do with tokens.
    } else {
      const own = modesOf(node.prelude);
      if (own.size) collect(node.nodes, themes, own);
    }
  }
}

// "222.2 84% 4.9%", "222.2 84% 4.9% / 0.5" and the comma form: channels meant for hsl(var(--x)).
const CHANNELS = /^-?[\d.]+(?:deg|rad|grad|turn)?(?:\s+|\s*,\s*)[\d.]+%(?:\s+|\s*,\s*)[\d.]+%(?:\s*[/,]\s*[\d.]+%?)?$/i;
const HEX = /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;
const COLOR_FUNCTION = /^(?:oklch|oklab|lch|lab|hsla?|rgba?|hwb|color|color-mix|light-dark)\(/i;
const NAMED = new Set(
  `transparent currentcolor aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue
  blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue
  darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid
  darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink
  deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold
  goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush
  lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey
  lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime
  limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen
  mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin
  navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise
  palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue
  saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow
  springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen`.split(/\s+/),
);

/** Whether the first function in `value` closes at its last character: one function, nothing after it. */
function isOneFunction(value) {
  let depth = 0;
  for (let i = 0; i < value.length; i++) {
    if (value[i] === "(") depth++;
    else if (value[i] === ")" && --depth === 0) return i === value.length - 1;
  }
  return false;
}

/** Whether a value is a color, following var() to the other tokens of the same mode. */
function isColor(value, lookup, seen = new Set()) {
  if (HEX.test(value) || NAMED.has(value.toLowerCase())) return true;
  if (COLOR_FUNCTION.test(value)) return isOneFunction(value);
  const name = value.match(/^var\(\s*(--[\w-]+)\s*\)$/)?.[1];
  if (!name || seen.has(name)) return false;
  const target = lookup(name);
  return target != null && isColor(target, lookup, seen.add(name));
}

const percent = (alpha) => (alpha.endsWith("%") ? alpha : `${Number((Number(alpha) * 100).toFixed(4))}%`);

/**
 * Converts a theme. Returns `tokens` (name -> value for :root), `dark` (name -> value for dark mode
 * only: what light-dark() can't hold, since it takes colors) and `warnings`.
 */
export function convertTheme(source) {
  const themes = { light: new Map(), dark: new Map(), skipped: [] };
  collect(parseCss(source), themes);
  if (!themes.light.size && !themes.dark.size) throw new CliError("it has no custom properties in :root or .dark");

  // hsl(var(--primary)) only works while --primary holds bare channels. They become a color here,
  // so what reads them has to change too.
  const channels = new Set();
  for (const map of [themes.light, themes.dark]) for (const [name, value] of map) if (CHANNELS.test(value)) channels.add(name);
  const color = (value) =>
    CHANNELS.test(value)
      ? `hsl(${value})`
      : value.replace(/\bhsla?\(\s*var\(\s*(--[\w-]+)\s*\)\s*(?:[/,]\s*([\d.]+%?)\s*)?\)/gi, (match, name, alpha) => {
          if (!channels.has(name)) return match;
          return alpha ? `color-mix(in oklab, var(${name}) ${percent(alpha)}, transparent)` : `var(${name})`;
        });
  const light = new Map([...themes.light].map(([name, value]) => [name, color(value)]));
  const darkAll = new Map([...themes.dark].map(([name, value]) => [name, color(value)]));

  const inLight = (name) => light.get(name);
  const inDark = (name) => darkAll.get(name) ?? light.get(name);
  const tokens = new Map();
  const dark = new Map();
  const warnings = themes.skipped.map((prelude) => `Skipped the tokens inside ${prelude}: only :root and .dark are read.`);
  for (const [name, value] of light) {
    const other = darkAll.get(name) ?? value;
    if (other === value) tokens.set(name, value);
    else if (isColor(value, inLight) && isColor(other, inDark)) tokens.set(name, `light-dark(${value}, ${other})`);
    else {
      tokens.set(name, value);
      dark.set(name, other);
      warnings.push(`${name} isn't a color light-dark() can hold: its dark value goes in a rule of its own.`);
    }
  }
  for (const [name, value] of darkAll) {
    if (light.has(name)) continue;
    dark.set(name, value);
    warnings.push(`${name} is only set in .dark: it goes in the dark rule, with no light value.`);
  }
  return { tokens, dark, warnings };
}

const declarations = (map, indent) => [...map].map(([name, value]) => `${indent}${name}: ${value};\n`).join("");

/**
 * The rules for the values light-dark() can't hold. Bootstrap 6 also follows the operating system
 * while data-bs-theme isn't set; Bootstrap 5.3 is light until it is.
 */
export function darkRules(dark, major, indent = "") {
  if (!dark.size) return "";
  const rule = (selector, by) => `${by}${selector} {\n${declarations(dark, `${by}  `)}${by}}\n`;
  const system = `\n${indent}@media (prefers-color-scheme: dark) {\n${rule(`:root:not([data-bs-theme])`, `${indent}  `)}${indent}}\n`;
  return `\n${rule(`[data-bs-theme="dark"]`, indent)}${major === 5 ? "" : system}`;
}

/** The converted theme on its own. */
export const renderTheme = ({ tokens, dark }, major) => `:root {\n${declarations(tokens, "  ")}}\n${darkRules(dark, major)}`;

/**
 * The converted theme in the registry's tokens.css: its values replace the ones there, tokens the
 * theme doesn't set keep theirs, and new ones follow.
 */
export function mergeTheme(tokensCss, { tokens, dark }, major) {
  const rest = new Map(tokens);
  const css = tokensCss.replace(/(shadcn-bootstrap theme: base=\w+)[^*]*/, "$1, with a theme of your own on top ").replace(/^([ \t]*)(--[\w-]+):[^;]*;/gm, (line, indent, name) => {
    if (!rest.has(name)) return line;
    const value = rest.get(name);
    rest.delete(name);
    return `${indent}${name}: ${value};`;
  });
  const root = css.indexOf(":root {");
  const end = css.indexOf("}", root);
  if (root < 0 || end < 0) throw new CliError("The registry's tokens.css has no :root rule to put the theme in.");
  const closing = css.lastIndexOf("\n", end) + 1;
  const indent = css.slice(closing, end);
  return css.slice(0, closing) + declarations(rest, `${indent}  `) + css.slice(closing, end + 2) + darkRules(dark, major, indent) + css.slice(end + 2);
}
