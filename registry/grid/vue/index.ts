export { default as Container } from "./Container.vue";
export { default as Row } from "./Row.vue";
export { default as Col } from "./Col.vue";

// Bootstrap's breakpoints. Its 2xl is `xxl` here, so it works as a prop: <Col :xxl="3">.
export const breakpoints = ["sm", "md", "lg", "xl", "xxl"] as const;
export type Breakpoint = (typeof breakpoints)[number];
export const breakpointPrefix = (bp: Breakpoint) => (bp === "xxl" ? "2xl" : bp);

/** One value for every width, or one per breakpoint: `{ base: 1, md: 2 }`. */
export type Responsive<T> = T | ({ base?: T } & Partial<Record<Breakpoint, T>>);

/** Bootstrap's spacing scale, as its gutter classes name it: `g-0` to `g-12`. */
export type Gutter = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
/** A width in twelfths, `"auto"` for the content's width, or `true` for an equal share. */
export type ColSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | "auto" | true;
export type RowCols = 1 | 2 | 3 | 4 | 5 | 6 | "auto";
export type ColOffset = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;

/** `{ base: 1, md: 2 }` under the name `row-cols` becomes `row-cols-1 md:row-cols-2`. */
export function responsive<T extends string | number>(name: string, value: Responsive<T> | undefined): string[] {
  if (value === undefined) return [];
  if (typeof value !== "object") return [`${name}-${value}`];
  const out: string[] = [];
  if (value.base !== undefined) out.push(`${name}-${value.base}`);
  for (const bp of breakpoints) if (value[bp] !== undefined) out.push(`${breakpointPrefix(bp)}:${name}-${value[bp]}`);
  return out;
}

export function containerClass(fluid: boolean | Breakpoint = false): string {
  return fluid === true ? "container-fluid" : fluid ? `${breakpointPrefix(fluid)}:container` : "container";
}

/** The width classes of a column; `col` when it has none, for an equal share of the row. */
export function colClasses(span: ColSpan | undefined, sizes: Partial<Record<Breakpoint, ColSpan>>): string[] {
  // A bare attribute (<Col span>) arrives as "": Vue only casts it to true when Boolean is the first type.
  const one = (value: ColSpan | "", bp?: Breakpoint) => `${bp ? `${breakpointPrefix(bp)}:` : ""}${value === true || value === "" ? "col" : `col-${value}`}`;
  const out: string[] = [];
  if (span !== undefined) out.push(one(span));
  for (const bp of breakpoints) {
    const value = sizes[bp];
    if (value !== undefined) out.push(one(value, bp));
  }
  return out.length ? out : ["col"];
}
