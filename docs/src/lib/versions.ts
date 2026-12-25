// The docs cover two Bootstrap versions. Bootstrap 6 is the default and the site itself; the
// Bootstrap 5.3 page of /docs/<path>/ is /docs/v5/<path>/, a file (or a component) of its own.
// The v5.3 menus are the Bootstrap 6 ones, mapped through here: a page joins them by existing.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "./build-info";
import { catalog, chartTypes, componentHref } from "./catalog";

const V5 = "/docs/v5/";

export const isV5Page = (path: string) => path.startsWith(V5);
export const componentHrefV5 = (name: string) => `${V5}components/${name}/`;

const v5Path = (href: string) => (href === "/themes/" ? `${V5}themes/` : href.replace(/^\/docs\//, V5));

function pageExists(href: string): boolean {
  if (chartTypes.some((t) => href === `${V5}charts/${t}/`)) return true;
  const file = join(ROOT, "docs/src/pages", href);
  return [".mdx", ".astro", "/index.mdx", "/index.astro"].some((ext) => existsSync(file.replace(/\/$/, "") + ext));
}

/** The Bootstrap 5.3 page with the same content, if there is one. */
export function hrefV5(href: string): string | undefined {
  const component = catalog.components.find((c) => componentHref(c) === href);
  if (component) return componentHrefV5(component.name);
  const v5 = v5Path(href);
  return isV5Page(v5) && pageExists(v5) ? v5 : undefined;
}

/** Where the version switcher goes: the same page, or the closest one above it that the version has. */
export function versionHrefs(path: string): { 5: string; 6: string } {
  if (isV5Page(path)) {
    const component = catalog.components.find((c) => componentHrefV5(c.name) === path);
    return { 5: path, 6: component ? componentHref(component) : path === `${V5}themes/` ? "/themes/" : path.replace(V5, "/docs/") };
  }
  let from = path;
  while (from.startsWith("/docs/") && !hrefV5(from)) from = from.replace(/[^/]+\/$/, "");
  return { 5: hrefV5(from) ?? V5, 6: path };
}
