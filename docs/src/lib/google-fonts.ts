// The font list behind the theme generator's font picker. Build time only (Node).
//
// With GOOGLE_FONTS_API_KEY set (docs/.env locally, the project's environment variables on
// Vercel), the list is every family in Google Fonts, most popular first, from the Google
// Fonts Developer API. The key stays on the build machine: pages get the list, never the key.
// Without a key, or when the request fails, the build carries on with a short built-in list.
import { FONT_CATEGORIES, fromTuple, type FontCategory, type FontEntry, type FontTuple } from "./fonts";
import fallback from "./google-fonts-fallback.json";

const API = "https://www.googleapis.com/webfonts/v1/webfonts?sort=popularity&capability=VF";

interface ApiFont {
  family: string;
  category: string;
  variants: string[];
  axes?: { tag: string; start: number; end: number }[];
}

export interface FontList {
  fonts: FontEntry[];
  /** "api": the full Google Fonts list. "fallback": the built-in list. */
  source: "api" | "fallback";
}

// The docs set text between regular and bold, so that's the range a theme asks for.
const MIN = 400;
const MAX = 700;

/** The css2 weight spec for a family, or null when it has no upright style to load. */
function weights(font: ApiFont): string | null {
  const upright = font.variants.filter((v) => !v.includes("italic"));
  if (!upright.length) return null;
  const axis = font.axes?.find((a) => a.tag === "wght");
  if (axis) {
    const lo = Math.max(axis.start, MIN);
    const hi = Math.min(axis.end, MAX);
    if (lo < hi) return `${lo}..${hi}`;
    if (lo === hi) return lo === MIN ? "" : String(lo);
    return axis.start === axis.end ? String(axis.start) : `${axis.start}..${axis.end}`;
  }
  const all = [...new Set(upright.map((v) => (v === "regular" ? 400 : Number(v))))].filter(Number.isFinite).sort((a, b) => a - b);
  const wanted = all.filter((w) => w >= MIN && w <= MAX);
  const list = wanted.length ? wanted : all.slice(0, 1);
  return list.length === 1 && list[0] === MIN ? "" : list.join(";");
}

export function toEntries(items: ApiFont[]): FontEntry[] {
  const entries: FontEntry[] = [];
  for (const item of items) {
    // Icon fonts are not text faces.
    if (/^Material (Icons|Symbols)/.test(item.family)) continue;
    if (!(FONT_CATEGORIES as readonly string[]).includes(item.category)) continue;
    const wght = weights(item);
    if (wght === null) continue;
    entries.push({ family: item.family, category: item.category as FontCategory, wght });
  }
  return entries;
}

const builtIn = (): FontList => ({ fonts: (fallback as FontTuple[]).map(fromTuple), source: "fallback" });

async function load(): Promise<FontList> {
  const key = import.meta.env.GOOGLE_FONTS_API_KEY ?? process.env.GOOGLE_FONTS_API_KEY;
  if (!key) {
    console.warn("[fonts] GOOGLE_FONTS_API_KEY is not set: the theme generator uses its built-in font list.");
    return builtIn();
  }
  try {
    // The key goes in a header, not the URL, so it stays out of logs and error messages.
    const res = await fetch(API, { headers: { "X-Goog-Api-Key": key }, signal: AbortSignal.timeout(15_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const fonts = toEntries(((await res.json()) as { items?: ApiFont[] }).items ?? []);
    if (!fonts.length) throw new Error("empty list");
    return { fonts, source: "api" };
  } catch (error) {
    console.warn(`[fonts] Google Fonts API request failed (${(error as Error).message}): using the built-in font list.`);
    return builtIn();
  }
}

let list: Promise<FontList> | undefined;
/** The font list, fetched once per build (or dev server run). */
export const googleFonts = () => (list ??= load());
