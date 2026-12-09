// Google Fonts helpers shared by the theme generator's page (build time) and its script
// (browser). Pure: no environment access. The list itself comes from ./google-fonts.ts.

export const FONT_CATEGORIES = ["sans-serif", "serif", "display", "handwriting", "monospace"] as const;
export type FontCategory = (typeof FONT_CATEGORIES)[number];

export const CATEGORY_LABELS: Record<FontCategory, string> = {
  "sans-serif": "Sans serif",
  serif: "Serif",
  display: "Display",
  handwriting: "Handwriting",
  monospace: "Monospace",
};

export interface FontEntry {
  family: string;
  category: FontCategory;
  /**
   * The weights to request, in css2 syntax: "400..700" (variable), "400;700" (static),
   * or "" when regular 400 is all there is to ask for.
   */
  wght: string;
}

/** Wire format of /themes/fonts.json: [family, index into FONT_CATEGORIES, wght]. */
export type FontTuple = [family: string, category: number, wght: string];

export const toTuple = (f: FontEntry): FontTuple => [f.family, FONT_CATEGORIES.indexOf(f.category), f.wght];
export const fromTuple = ([family, category, wght]: FontTuple): FontEntry => ({
  family,
  category: FONT_CATEGORIES[category] ?? "sans-serif",
  wght,
});

/** How many fonts the picker shows at once. */
export const FONT_LIMIT = 16;

/** What --font-sans and --font-mono lead with by default (packages/css/themes/themes.mjs). */
export const DEFAULT_SANS = { family: "Geist", wght: "400..700" };
export const DEFAULT_MONO = { family: "Geist Mono", wght: "400..600" };

type Loadable = Pick<FontEntry, "family" | "wght">;

const familyParam = ({ family, wght }: Loadable) =>
  `family=${encodeURIComponent(family).replace(/%20/g, "+")}${wght ? `:wght@${wght}` : ""}`;

/** A Google Fonts stylesheet URL for the given families. */
export const fontsUrl = (fonts: Loadable[]) => `https://fonts.googleapis.com/css2?${fonts.map(familyParam).join("&")}&display=swap`;

/**
 * A stylesheet URL for the picker's labels: each family at one weight, cut down to the
 * characters of the names, so sixteen previews cost a few kilobytes.
 */
export function previewUrl(fonts: Loadable[]) {
  const text = [...new Set(fonts.map((f) => f.family).join(""))].sort().join("");
  const families = fonts.map(({ family, wght }) => {
    const first = parseInt(wght, 10);
    return familyParam({ family, wght: wght && first !== 400 ? String(first) : "" });
  });
  return `https://fonts.googleapis.com/css2?${families.join("&")}&text=${encodeURIComponent(text)}&display=swap`;
}

/** The <head> tags that load a theme's fonts. */
export function fontLinks(sans: Loadable = DEFAULT_SANS) {
  return [
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    `<link rel="stylesheet" href="${fontsUrl([sans, DEFAULT_MONO]).replace(/&/g, "&amp;")}">`,
  ].join("\n");
}
