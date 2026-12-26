// Computes colors the way a browser does, from the CSS the build ships: custom properties,
// light-dark(), color-mix(), then alpha compositing and WCAG 2 contrast.
import { readFileSync } from "node:fs";
import postcss from "postcss";

/** The rules of a CSS file: declared(selector, prop) and the custom properties set on :root. */
export function readCss(file) {
  const root = postcss.parse(readFileSync(file, "utf8"));
  const layered = {};
  const unlayered = {};
  const plain = [];
  const contrastMore = {};
  root.walkRules((rule) => {
    const parents = [];
    for (let at = rule.parent; at && at.type !== "root"; at = at.parent) parents.push(at);
    const media = parents.find((at) => at.name === "media");
    const set = (target) => rule.each((node) => node.type === "decl" && node.prop.startsWith("--") && (target[node.prop] = node.value));
    const isRoot = rule.selectors.includes(":root");
    if (media) {
      if (isRoot && media.params.includes("prefers-contrast")) set(contrastMore);
      return;
    }
    plain.push(rule);
    // An unlayered declaration beats a layered one wherever it comes.
    if (isRoot) set(parents.some((at) => at.name === "layer") ? layered : unlayered);
  });
  return {
    vars: { ...layered, ...unlayered },
    contrastMore,
    /** The last value of `prop` in the rules for exactly `selector` (as Sass prints it). */
    declared(selector, prop) {
      const decls = plain.filter((rule) => rule.selectors.includes(selector)).flatMap((rule) => rule.nodes.filter((node) => node.prop === prop));
      if (!decls.length) throw new Error(`${file}: no ${prop} on ${selector}`);
      return decls.at(-1).value;
    },
  };
}

/** Splits on a separator outside parentheses. */
function split(text, separator) {
  const parts = [""];
  let depth = 0;
  for (const ch of text) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (!depth && (separator === " " ? /\s/ : /,/).test(ch)) parts.push("");
    else parts[parts.length - 1] += ch;
  }
  return parts.map((part) => part.trim()).filter(Boolean);
}

const number = (text) => (text.endsWith("%") ? parseFloat(text) / 100 : parseFloat(text));

// Colors are { lab: [L, a, b], alpha }, in OKLab.
const fromOklch = (l, c, h, alpha = 1) => ({ lab: [l, c * Math.cos((h * Math.PI) / 180), c * Math.sin((h * Math.PI) / 180)], alpha });

function toLinear([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((v) => Math.min(Math.max(v, 0), 1));
}

const encode = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const decode = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

function mix(space, one, two, share) {
  const alpha = one.alpha * share + two.alpha * (1 - share);
  if (!alpha) return { lab: [0, 0, 0], alpha };
  const blend = (x, y) => (x * one.alpha * share + y * two.alpha * (1 - share)) / alpha;
  if (space === "oklab") return { lab: one.lab.map((v, i) => blend(v, two.lab[i])), alpha };
  if (space !== "oklch") throw new Error(`color-mix(in ${space}) is not supported here`);
  // Mixing with transparent keeps the color: transparent has no hue or lightness of its own.
  if (!one.alpha || !two.alpha) return { lab: (one.alpha ? one : two).lab, alpha };
  const polar = ({ lab: [l, a, b] }) => [l, Math.hypot(a, b), (Math.atan2(b, a) * 180) / Math.PI];
  const [l1, c1, h1] = polar(one);
  const [l2, c2, h2] = polar(two);
  const turn = ((h2 - h1 + 540) % 360) - 180;
  return fromOklch(blend(l1, l2), blend(c1, c2), h1 + turn * (1 - share), alpha);
}

/** The computed color of a CSS value, with these custom properties, in "light" or "dark" mode. */
export function resolve(value, vars, mode) {
  const text = value.trim();
  if (text === "transparent") return { lab: [0, 0, 0], alpha: 0 };
  const [, name, body] = text.match(/^([\w-]+)\((.*)\)$/s) ?? [];
  if (name === "var") {
    const [prop, fallback] = split(body, ",");
    const next = vars[prop] ?? fallback;
    if (next === undefined) throw new Error(`${prop} is not defined`);
    return resolve(next, vars, mode);
  }
  if (name === "light-dark") return resolve(split(body, ",")[mode === "light" ? 0 : 1], vars, mode);
  if (name === "oklch") {
    const [l, c, h, , alpha = "1"] = split(body, " ");
    return fromOklch(number(l), number(c), number(h), number(alpha));
  }
  if (name === "color-mix") {
    const [space, one, two] = split(body, ",");
    const stop = (part) => {
      const [color, share] = split(part, " ");
      // A share can be a custom property, such as --sb-ring-opacity.
      const [, prop, fallback] = share?.match(/^var\((--[\w-]+)(?:,\s*([^)]+))?\)$/) ?? [];
      return { color: resolve(color, vars, mode), share: share && number(prop ? (vars[prop] ?? fallback) : share) };
    };
    const [a, b] = [stop(one), stop(two)];
    return mix(space.replace("in ", ""), a.color, b.color, a.share ?? (b.share === undefined ? 0.5 : 1 - b.share));
  }
  throw new Error(`Can't resolve the color "${text}"`);
}

/** Paints colors on top of each other, the first at the bottom: linear-light [r, g, b]. */
function paint(layers) {
  const rgb = layers.map(({ lab, alpha }) => ({ srgb: toLinear(lab).map(encode), alpha }));
  return rgb.reduce((under, { srgb, alpha }) => srgb.map((v, i) => v * alpha + under[i] * (1 - alpha)), [1, 1, 1]).map(decode);
}

/** WCAG contrast of the last color against the ones below it, bottom first. */
export function contrastOn(surfaces, color) {
  const luminance = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const [hi, lo] = [luminance(paint(surfaces)), luminance(paint([...surfaces, color]))].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
