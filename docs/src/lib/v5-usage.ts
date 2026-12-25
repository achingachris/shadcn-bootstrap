// Framework code for the examples of the Bootstrap 5.3 component pages. The components have the same
// names and props in both versions, so the code comes from the Bootstrap 6 example with the same
// title, with its utility classes swapped for Bootstrap 5's. Whatever doesn't carry over completely
// gives null, and the page shows that example's HTML alone.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { supportsV5 } from "./bootstrap5";
import { ROOT } from "./build-info";
import { getExamples, type ExampleSection } from "./catalog";
import { componentsIn, toFrameworks, type FrameworkSnippets } from "./frameworks";

const css = (path: string) => readFileSync(join(ROOT, path), "utf8").replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)/g, "");
const classesIn = (text: string) =>
  new Set([...text.matchAll(/\.((?:[A-Za-z_-]|\\.)(?:[\w-]|\\.)*)/g)].map((m) => m[1].replace(/\\(.)/g, "$1")));

const v5Css = css("node_modules/bootstrap5/dist/css/bootstrap.css") + css("dist/css/v5/shadcn-bootstrap.css");
const v5Classes = classesIn(v5Css);
const v6Classes = classesIn(css("node_modules/bootstrap/dist/css/bootstrap.css"));

// Bootstrap 6's spacing steps 0-12 on Bootstrap 5's 0-5, by nearest size.
const SPACE = [0, 1, 2, 2, 3, 3, 4, 4, 4, 4, 5, 5, 5];
// Radius steps by the token both bridges map them to; "" is plain .rounded.
const RADIUS = ["-0", "-1", "-1", "-1", "", "", "-3", "-4", "-5", "-5"];
const CLASSES: Record<string, string> = {
  "fg-body": "text-body",
  "fg-1": "text-body",
  "fg-2": "text-body-secondary",
  "fg-3": "text-body-secondary",
  "fg-danger": "text-danger",
  "fg-success": "text-success",
  "fg-info": "text-info",
  "fg-warning": "text-warning",
  "bg-1": "bg-body-tertiary",
  "bg-2": "bg-body-secondary",
  "fs-xs": "small",
  "fs-sm": "small",
  "text-sm": "small",
  "fs-md": "fs-6",
  "fs-lg": "fs-5",
  "fs-2xl": "fs-4",
  "fs-3xl": "fs-3",
  "fs-4xl": "fs-2",
};

function toV5Class(name: string): string {
  const [, breakpoint, base] = name.match(/^(?:(sm|md|lg|xl|2xl):)?(.+)$/)!;
  const space = base.match(/^([pm][trblxyse]?|gap|row-gap|column-gap|g[xy]?)-(\d+)$/);
  const radius = base.match(/^rounded-(\d)$/);
  const v5 = space ? `${space[1]}-${SPACE[Number(space[2])]}` : radius ? `rounded${RADIUS[Number(radius[1])]}` : (CLASSES[base] ?? base);
  if (!breakpoint) return v5;
  // md:d-flex -> d-md-flex, md:justify-content-start -> justify-content-md-start
  const at = v5.lastIndexOf("-");
  return `${v5.slice(0, at)}-${breakpoint === "2xl" ? "xxl" : breakpoint}${v5.slice(at)}`;
}

const CLASS_ATTR = /\b(class|className)="([^"]*)"/g;
// <Row gutter={5}>, :gutter="5", [gutter]="5", and gutterX / gutterY.
const GUTTER = /(\bgutter(?:-?[XxYy])?\]?)=([{"])(\d+)(?=[}"])/g;
const V6_ONLY_CODE = /\bgutter(?:-?[XxYy])?\]?=(?:\{\{|"\{)|data-bs-toggle="(?:menu|dialog|drawer|toggler|combobox|datepicker)"|\b(?:sm|md|lg|xl|2xl):/;

/** The code with Bootstrap 5's classes, or null when something in it is still Bootstrap 6 only. */
export function toV5(code: string): string | null {
  let ok = true;
  const steps = code.replace(GUTTER, (_, prop: string, open: string, n: string) => `${prop}=${open}${SPACE[Number(n)]}`);
  const out = steps.replace(CLASS_ATTR, (_, attr: string, value: string) => {
    const names = value.split(/\s+/).filter(Boolean).map((c) => (v5Classes.has(c) && !/^(?:[pmg]|gap|row-gap|column-gap|rounded)/.test(c) ? c : toV5Class(c)));
    if (names.some((c) => c.includes(":") || (v6Classes.has(c) && !v5Classes.has(c)))) ok = false;
    return `${attr}="${[...new Set(names)].join(" ")}"`;
  });
  const variables = out.match(/--bs-[\w-]+/g) ?? [];
  return ok && !V6_ONLY_CODE.test(out) && variables.every((v) => v5Css.includes(v)) ? out : null;
}

/** An example's words, to tell whether the two versions still show the same thing. */
const words = (html: string) => html.replace(/<!--[\s\S]*?-->|<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

export function v5Usage(name: string, example: ExampleSection): FrameworkSnippets | null {
  const twin = getExamples(name).find((e) => e.title === example.title);
  return twin && words(twin.code) === words(example.code) ? usageFromV6(twin.code) : null;
}

/** Component usage on Bootstrap 5.3, from the Bootstrap 6 markup of the same thing. */
export function usageFromV6(html: string): FrameworkSnippets | null {
  if (!componentsIn(html).every(supportsV5)) return null;
  const v6 = toFrameworks(html);
  const [react, vue, angular] = [toV5(v6.react), toV5(v6.vue), toV5(v6.angular)];
  return react && vue && angular ? { ...v6, react, vue, angular } : null;
}
