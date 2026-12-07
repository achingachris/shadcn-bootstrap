// Writes the logo files into docs/public from docs/src/lib/logo.mjs:
//   logo.svg, logo-dark.svg, logo-tile.svg, favicon.svg, favicon.ico (16/32/48), apple-touch-icon.png (180),
//   og.png (1200x630).
// The output is committed. Run `npm run build:brand` after changing the mark or the Open Graph card.
// The card's text is set in a system font (Geist is not a local file), so render it on macOS.
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { root, pkg } from "./lib.mjs";
import { viewBox, logo, logoSmall, logoPaths } from "../docs/src/lib/logo.mjs";

const out = join(root, "docs/public");
const INK = "#0a0a0a";
const PAPER = "#fafafa";
const MUTED = "#737373";

const svg = (body, attrs = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"${attrs}>${body}</svg>\n`;
const png = (source, size) => sharp(Buffer.from(source)).resize(size, size).png().toBuffer();

// logo.svg and logo-dark.svg: the mark as drawn, for light and dark backgrounds (the README uses both).
await writeFile(join(out, "logo.svg"), svg(logoPaths(logo, INK)));
await writeFile(join(out, "logo-dark.svg"), svg(logoPaths(logo, PAPER)));

// favicon.svg: the small cut, following the browser's color scheme.
await writeFile(
  join(out, "favicon.svg"),
  svg(`<style>g{color:${INK}}@media(prefers-color-scheme:dark){g{color:${PAPER}}}</style><g>${logoPaths(logoSmall)}</g>`),
);

// Raster fallbacks sit on a white tile: a transparent black mark would vanish on a dark tab.
const tile = (cut, size, { radius, scale }) =>
  svg(
    `<rect width="64" height="64" rx="${radius}" fill="#fff"/><g transform="translate(32 32) scale(${scale}) translate(-32 -32)">${logoPaths(cut, INK)}</g>`,
    size ? ` width="${size}" height="${size}"` : "",
  );

// logo-tile.svg: readable on any background. The README falls back to it where a renderer
// ignores <picture>, so the mark never lands black on a dark page.
await writeFile(join(out, "logo-tile.svg"), tile(logo, null, { radius: 14, scale: 0.8 }));

// favicon.ico: PNG images in an ICO container.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((size) => png(tile(logoSmall, size, { radius: 12, scale: 0.88 }), size)));
const header = Buffer.alloc(6 + 16 * images.length);
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(images.length, 4);
let offset = header.length;
images.forEach((image, i) => {
  const entry = 6 + 16 * i;
  header.writeUInt8(sizes[i], entry); // width
  header.writeUInt8(sizes[i], entry + 1); // height
  header.writeUInt16LE(1, entry + 4); // color planes
  header.writeUInt16LE(32, entry + 6); // bits per pixel
  header.writeUInt32LE(image.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += image.length;
});
await writeFile(join(out, "favicon.ico"), Buffer.concat([header, ...images]));

// apple-touch-icon.png: iOS rounds the corners itself, so the tile is square.
await writeFile(join(out, "apple-touch-icon.png"), await png(tile(logo, 180, { radius: 0, scale: 0.72 }), 180));

// og.png: the Open Graph / Twitter card.
const font = `font-family="Geist, 'Helvetica Neue', Helvetica, Arial, sans-serif"`;
const host = new URL(pkg.homepage).host;
const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#fff"/>
  <svg x="73" y="48" width="224" height="224" viewBox="${viewBox}">${logoPaths(logo, INK)}</svg>
  <text x="80" y="388" ${font} font-size="92" font-weight="700" letter-spacing="-3" fill="${INK}">${pkg.name}</text>
  <text x="80" y="452" ${font} font-size="35" fill="${MUTED}">The shadcn/ui look and own-your-code workflow for Bootstrap 6.</text>
  <rect x="80" y="518" width="1040" height="1" fill="#e5e5e5"/>
  <text x="80" y="566" ${font} font-size="26" fill="${MUTED}">Unofficial community port of shadcn/ui</text>
  <text x="1120" y="566" ${font} font-size="26" font-weight="500" fill="${INK}" text-anchor="end">${host}</text>
</svg>`;
await writeFile(join(out, "og.png"), await sharp(Buffer.from(card)).png({ compressionLevel: 9 }).toBuffer());

console.log(`brand: wrote logo.svg, logo-dark.svg, logo-tile.svg, favicon.svg, favicon.ico, apple-touch-icon.png and og.png to docs/public`);
