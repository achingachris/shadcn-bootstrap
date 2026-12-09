// The shadcn-bootstrap mark: an outlined layer floating over a solid one, in a 64x64 viewBox.
// Single source for the header logo (Logo.astro) and the files `npm run build:brand` writes
// into docs/public (logo.svg, favicon.svg, favicon.ico, apple-touch-icon.png, og.png).

import { createHash } from "node:crypto";

export const viewBox = "0 0 64 64";

/** The mark as drawn. Use from about 48px up (Open Graph image, touch icon, logo.svg). */
export const logo = {
  top: "M60.38 27.56L34.35 40.88A3.32 1.7 0 0 1 29.65 40.88L3.62 27.56A3.32 1.7 0 0 1 3.62 25.16L29.65 11.83A3.32 1.7 0 0 1 34.35 11.83L60.38 25.16A3.32 1.7 0 0 1 60.38 27.56Z",
  bottom: "M54.26 32.57L35.11 42.38A4.99 3.38 0 0 1 28.89 42.38L9.74 32.57L3.33 35.86A3.97 2.35 0 0 0 3.33 39.43L29.36 52.75A3.97 2.35 0 0 0 34.64 52.75L60.67 39.43A3.97 2.35 0 0 0 60.67 35.86Z",
  stroke: 1.31,
};

/** Small-size cut: same shape with a heavier outline and a wider gap, so it holds up at 16 to 32px. */
export const logoSmall = {
  top: "M59.82 27.65L34.3 40.71A3.25 1.66 0 0 1 29.7 40.71L4.18 27.65A3.25 1.66 0 0 1 4.18 25.29L29.7 12.23A3.25 1.66 0 0 1 34.3 12.23L59.82 25.29A3.25 1.66 0 0 1 59.82 27.65Z",
  bottom: "M55.81 32.92L35.61 43.26A6.12 4.53 0 0 1 28.39 43.26L8.19 32.92L3.62 35.26A4.48 2.89 0 0 0 3.62 39.8L29.14 52.87A4.48 2.89 0 0 0 34.86 52.87L60.38 39.8A4.48 2.89 0 0 0 60.38 35.26Z",
  stroke: 2.46,
};

/**
 * Changes whenever the mark does. The layout appends it to the icon and card URLs, so a browser
 * or a social scraper holding the previous image under the same file name fetches the new one.
 */
export const logoVersion = createHash("sha256").update(JSON.stringify([logo, logoSmall])).digest("hex").slice(0, 8);

/** The two paths of a cut, painted with `color`. */
export function logoPaths(cut = logo, color = "currentColor") {
  return `<path d="${cut.top}" fill="none" stroke="${color}" stroke-width="${cut.stroke}"/><path d="${cut.bottom}" fill="${color}"/>`;
}
