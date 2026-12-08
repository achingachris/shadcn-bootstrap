import { Directive, computed, input } from "@angular/core";

// Bootstrap's breakpoints. Its 2xl is `xxl` here, so it works as an input: <div sbCol [xxl]="3">.
const breakpoints = ["sm", "md", "lg", "xl", "xxl"] as const;
export type SbBreakpoint = (typeof breakpoints)[number];
const prefix = (bp: SbBreakpoint) => (bp === "xxl" ? "2xl" : bp);

/** One value for every width, or one per breakpoint: `{ base: 1, md: 2 }`. */
export type SbResponsive<T> = T | ({ base?: T } & Partial<Record<SbBreakpoint, T>>);

/** Bootstrap's spacing scale, as its gutter classes name it: `g-0` to `g-12`. */
export type SbGutter = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
/** A width in twelfths, `"auto"` for the content's width, or `true` for an equal share. */
export type SbColSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | "auto" | true;

/** `{ base: 1, md: 2 }` under the name `row-cols` becomes `row-cols-1 md:row-cols-2`. */
function responsive<T extends string | number>(name: string, value: SbResponsive<T> | undefined): string[] {
  if (value === undefined) return [];
  if (typeof value !== "object") return [`${name}-${value}`];
  const out: string[] = [];
  if (value.base !== undefined) out.push(`${name}-${value.base}`);
  for (const bp of breakpoints) if (value[bp] !== undefined) out.push(`${prefix(bp)}:${name}-${value[bp]}`);
  return out;
}

// A bare attribute (<div sbCol span>) arrives as "".
const colClass = (span: SbColSpan | "", bp?: SbBreakpoint) => `${bp ? `${prefix(bp)}:` : ""}${span === true || span === "" ? "col" : `col-${span}`}`;

/** `<div sbContainer>`: centers the page's content and pads its sides (Bootstrap's .container). */
@Directive({ selector: "[sbContainer]", host: { "[class]": "cls()", "data-slot": "container" } })
export class SbContainer {
  /** `fluid` for full width at every size, or a breakpoint: full width until it, Bootstrap's container from it. */
  readonly fluid = input(false, { transform: (value: boolean | SbBreakpoint | "") => (value === "" ? true : value) });
  protected readonly cls = computed(() => {
    const fluid = this.fluid();
    return fluid === true ? "container-fluid" : fluid ? `${prefix(fluid)}:container` : "container";
  });
}

/** `<div sbRow [gutter]="4">`: a row of the 12-column grid (Bootstrap's .row). Its children are `sbCol`s. */
@Directive({ selector: "[sbRow]", host: { "[class]": "cls()", "data-slot": "row" } })
export class SbRow {
  /** Columns per row, whatever their own width: `[cols]="3"` or `[cols]="{ base: 1, md: 2 }"`. */
  readonly cols = input<SbResponsive<1 | 2 | 3 | 4 | 5 | 6 | "auto">>();
  /** Space between columns, both ways, on Bootstrap's spacing scale. */
  readonly gutter = input<SbResponsive<SbGutter>>();
  /** Horizontal space between columns only. */
  readonly gutterX = input<SbResponsive<SbGutter>>();
  /** Vertical space between wrapped columns only. */
  readonly gutterY = input<SbResponsive<SbGutter>>();

  protected readonly cls = computed(() =>
    ["row", ...responsive("row-cols", this.cols()), ...responsive("g", this.gutter()), ...responsive("gx", this.gutterX()), ...responsive("gy", this.gutterY())].join(" "),
  );
}

/** `<div sbCol [span]="12" [md]="8">`: a column of an `sbRow` (Bootstrap's .col and .col-*). */
@Directive({ selector: "[sbCol]", host: { "[class]": "cls()", "data-slot": "col" } })
export class SbCol {
  /** Width at every size: 1 to 12 twelfths, or `"auto"`. Without it the columns share the row. */
  readonly span = input<SbColSpan>();
  /** Width from 576px. */
  readonly sm = input<SbColSpan>();
  /** Width from 768px. */
  readonly md = input<SbColSpan>();
  /** Width from 1024px. */
  readonly lg = input<SbColSpan>();
  /** Width from 1280px. */
  readonly xl = input<SbColSpan>();
  /** Width from 1536px (Bootstrap's 2xl). */
  readonly xxl = input<SbColSpan>();
  /** Columns to skip before this one: `[offset]="2"` or `[offset]="{ md: 3 }"`. Bootstrap only has prefixed `md:offset-0` and the like, so an unprefixed 0 adds no class. */
  readonly offset = input<SbResponsive<0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11>>();

  protected readonly cls = computed(() => {
    const sizes = { sm: this.sm(), md: this.md(), lg: this.lg(), xl: this.xl(), xxl: this.xxl() };
    const span = this.span();
    const widths = span !== undefined ? [colClass(span)] : [];
    for (const bp of breakpoints) {
      const value = sizes[bp];
      if (value !== undefined) widths.push(colClass(value, bp));
    }
    // With no width at all, the column takes an equal share of the row.
    return [...(widths.length ? widths : ["col"]), ...responsive("offset", this.offset()).filter((c) => c !== "offset-0")].join(" ");
  });
}

export const SbGridImports = [SbContainer, SbRow, SbCol] as const;
