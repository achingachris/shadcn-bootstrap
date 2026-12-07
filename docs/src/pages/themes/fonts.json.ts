// /themes/fonts.json: the theme generator's font list, written at build time. The picker
// fetches it once and searches it in the browser. See src/lib/google-fonts.ts.
import type { APIRoute } from "astro";
import { toTuple } from "../../lib/fonts";
import { googleFonts } from "../../lib/google-fonts";

export const GET: APIRoute = async () => {
  const { fonts } = await googleFonts();
  return new Response(JSON.stringify(fonts.map(toTuple)), { headers: { "Content-Type": "application/json; charset=utf-8" } });
};
