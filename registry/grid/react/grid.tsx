import * as React from "react";
import { cn } from "@/lib/utils";

// Children passed from a Server Component can arrive as a lazy reference instead of an element
// (Next.js does this in development). asChild unwraps it before merging props into it.
function resolveChild(child: React.ReactNode): React.ReactNode {
  const lazy = child as { $$typeof?: symbol; _payload?: PromiseLike<React.ReactNode> } | null;
  return lazy?.$$typeof === Symbol.for("react.lazy") && typeof lazy._payload?.then === "function"
    ? React.use(lazy._payload)
    : child;
}

// Bootstrap's breakpoints. Its 2xl is `xxl` here: a prop's name can't start with a digit.
const breakpoints = ["sm", "md", "lg", "xl", "xxl"] as const;
type Breakpoint = (typeof breakpoints)[number];
const prefix = (bp: Breakpoint) => (bp === "xxl" ? "2xl" : bp);

/** One value for every width, or one per breakpoint: `{ base: 1, md: 2 }`. */
type Responsive<T> = T | ({ base?: T } & Partial<Record<Breakpoint, T>>);

/** Bootstrap's spacing scale, as its gutter classes name it: `g-0` to `g-12`. */
type Gutter = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
/** A width in twelfths, `"auto"` for the content's width, or `true` for an equal share. */
type ColSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | "auto" | true;

/** `{ base: 1, md: 2 }` under the name `row-cols` becomes `row-cols-1 md:row-cols-2`. */
function responsive<T extends string | number>(name: string, value: Responsive<T> | undefined) {
  if (value === undefined) return [];
  if (typeof value !== "object") return [`${name}-${value}`];
  return [
    value.base !== undefined && `${name}-${value.base}`,
    ...breakpoints.map((bp) => value[bp] !== undefined && `${prefix(bp)}:${name}-${value[bp]}`),
  ];
}

const colClass = (span: ColSpan, bp?: Breakpoint) => `${bp ? `${prefix(bp)}:` : ""}${span === true ? "col" : `col-${span}`}`;

type LayoutProps = React.ComponentProps<"div"> & {
  /** Render the child element with these classes instead of a `<div>`: `<Row asChild><form>…</form></Row>`. */
  asChild?: boolean;
};

function render(slot: string, classes: string, { asChild = false, children, ...props }: LayoutProps) {
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      "data-slot": slot,
      className: cn(classes, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <div data-slot={slot} className={classes} {...props}>
      {children}
    </div>
  );
}

type ContainerProps = LayoutProps & {
  /** `true` for full width at every size, or a breakpoint: full width until it, Bootstrap's container from it. */
  fluid?: boolean | Breakpoint;
};

/** Centers the page's content and pads its sides (Bootstrap's .container). */
function Container({ className, fluid = false, ...props }: ContainerProps) {
  return render("container", cn(fluid === true ? "container-fluid" : fluid ? `${prefix(fluid)}:container` : "container", className), props);
}

type RowProps = LayoutProps & {
  /** Columns per row, whatever their own width: `cols={3}` or `cols={{ base: 1, md: 2 }}`. */
  cols?: Responsive<1 | 2 | 3 | 4 | 5 | 6 | "auto">;
  /** Space between columns, both ways, on Bootstrap's spacing scale: `gutter={4}` or `gutter={{ base: 2, lg: 5 }}`. */
  gutter?: Responsive<Gutter>;
  /** Horizontal space between columns only. */
  gutterX?: Responsive<Gutter>;
  /** Vertical space between wrapped columns only. */
  gutterY?: Responsive<Gutter>;
};

/** A row of the 12-column grid (Bootstrap's .row). Its children are `<Col>`s. */
function Row({ className, cols, gutter, gutterX, gutterY, ...props }: RowProps) {
  return render(
    "row",
    cn("row", responsive("row-cols", cols), responsive("g", gutter), responsive("gx", gutterX), responsive("gy", gutterY), className),
    props,
  );
}

type ColProps = LayoutProps & {
  /** Width at every size: 1 to 12 twelfths, or `"auto"` for the content's width. Without it the columns share the row. */
  span?: ColSpan;
  /** Width from 576px. */
  sm?: ColSpan;
  /** Width from 768px. */
  md?: ColSpan;
  /** Width from 1024px. */
  lg?: ColSpan;
  /** Width from 1280px. */
  xl?: ColSpan;
  /** Width from 1536px (Bootstrap's 2xl). */
  xxl?: ColSpan;
  /** Columns to skip before this one: `offset={2}` or `offset={{ md: 3 }}`. Bootstrap only has prefixed `md:offset-0` and the like, so an unprefixed 0 adds no class. */
  offset?: Responsive<0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11>;
};

/**
 * A column of a `<Row>` (Bootstrap's .col and .col-*).
 *
 * <Row gutter={4}>
 *   <Col span={12} md={8}>…</Col>
 *   <Col span={12} md={4}>…</Col>
 * </Row>
 */
function Col({ className, span, sm, md, lg, xl, xxl, offset, ...props }: ColProps) {
  const sizes = { sm, md, lg, xl, xxl };
  const widths = [span !== undefined && colClass(span), ...breakpoints.map((bp) => sizes[bp] !== undefined && colClass(sizes[bp], bp))];
  // With no width at all, the column takes an equal share of the row.
  return render("col", cn(widths.some(Boolean) ? widths : "col", responsive("offset", offset).filter((c) => c !== "offset-0"), className), props);
}

export { Container, Row, Col };
