// What /docs/support/ says about each component, read from the catalog and registry/_v5, and the
// browser minimums, read from package.json's browserslist.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { supportsV5, v5Alternative } from "./bootstrap5";
import { ROOT } from "./build-info";
import { builtComponents, componentHref, type CatalogEntry } from "./catalog";
import { componentHrefV5 } from "./versions";

export type Stability = "stable" | "beta" | "experimental";

/**
 * `stability` in registry/catalog.json, else beta, or experimental for a component Bootstrap has
 * no base for (tiers 3 and 4). `stable` also takes `screenReader`, the date its manual pass was
 * recorded: the registry build refuses one without the other.
 */
export function stabilityOf(c: CatalogEntry & { stability?: Stability }): Stability {
  return c.stability ?? (c.tier >= 3 ? "experimental" : "beta");
}

export interface SupportRow {
  title: string;
  href: string;
  /** Its Bootstrap 5.3 page. */
  hrefV5: string;
  v5: boolean;
  /** What to use on Bootstrap 5.3 when `v5` is false. */
  alternative: string;
  stability: Stability;
}

export const supportRows: SupportRow[] = builtComponents.map((c) => ({
  title: c.title,
  href: componentHref(c),
  hrefV5: componentHrefV5(c.name),
  v5: supportsV5(c.name),
  alternative: v5Alternative(c.name),
  stability: stabilityOf(c),
}));

export const stabilityCount = (level: Stability, v5 = false) => supportRows.filter((r) => r.stability === level && (!v5 || r.v5)).length;

const LABELS: Record<string, string> = { chrome: "Chrome", edge: "Edge", firefox: "Firefox", safari: "Safari, on macOS, iOS and iPadOS" };
const { browserslist } = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as { browserslist: string[] };
export const browsers = browserslist.map((query) => {
  const [name, , version] = query.split(" ");
  return { name: LABELS[name] ?? name, version };
});
