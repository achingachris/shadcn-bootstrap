// Astro leaves a page's doctype out when it finds "<!doctype html" anywhere in the page's first
// chunk, such as in a preview's srcdoc or a copy button's code, and the page then renders in
// quirks mode. Put it back. Page fragments (the chart code) have no <html> and stay as they are.
import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (_, next) => {
  const response = await next();
  if (!response.headers.get("content-type")?.includes("text/html")) return response;
  const html = await response.text();
  return new Response(html.startsWith("<html") ? `<!DOCTYPE html>${html}` : html, response);
});
