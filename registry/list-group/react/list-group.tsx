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

const variants = {
  default: "",
  flush: "list-group-flush",
} as const;

const orientations = {
  vertical: "",
  horizontal: "list-group-horizontal",
} as const;

export type ListGroupVariant = keyof typeof variants;
export type ListGroupOrientation = keyof typeof orientations;

export function listGroupVariants({
  variant = "default",
  orientation = "vertical",
  numbered = false,
  className,
}: { variant?: ListGroupVariant; orientation?: ListGroupOrientation; numbered?: boolean; className?: string } = {}) {
  return cn("list-group", variants[variant], orientations[orientation], numbered && "list-group-numbered", className);
}

type ListGroupProps = React.ComponentProps<"ul"> & {
  variant?: ListGroupVariant;
  orientation?: ListGroupOrientation;
  /** Numbers the items; renders an <ol>. */
  numbered?: boolean;
  /** Render the single child element instead of the <ul>: a <div> or <nav> for a list of links or buttons. */
  asChild?: boolean;
};

/** A <ul> of ListGroupItems (<li>). For links or buttons, use <ListGroup asChild><div>…</div></ListGroup>. */
function ListGroup({ className, variant, orientation, numbered = false, asChild = false, children, ...props }: ListGroupProps) {
  const classes = listGroupVariants({ variant, orientation, numbered, className });
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      "data-slot": "list-group",
      className: cn(classes, children.props.className),
    } as React.Attributes & { className: string });
  }
  if (numbered) {
    return (
      <ol data-slot="list-group" className={classes} {...(props as React.ComponentProps<"ol">)}>
        {children}
      </ol>
    );
  }
  return (
    <ul data-slot="list-group" className={classes} {...props}>
      {children}
    </ul>
  );
}

type ListGroupItemProps = React.ComponentProps<"li"> & {
  /** The current or selected item (aria-current="true"). */
  active?: boolean;
  disabled?: boolean;
  /**
   * Render the single child element (an <a>, a <button> or a <label>) with the item's classes instead
   * of an <li>. It becomes an action: full width, hover and focus states.
   */
  asChild?: boolean;
};

function ListGroupItem({ className, active = false, disabled = false, asChild = false, children, ...props }: ListGroupItemProps) {
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    const tag = typeof children.type === "string" ? children.type : null;
    const action = tag !== "li" && tag !== "div";
    // Only set state attributes when on, so the child's own aria-current (e.g. "page") survives.
    const state: Record<string, unknown> = {};
    if (active && (children.props as Record<string, unknown>)["aria-current"] === undefined) state["aria-current"] = "true";
    if (disabled) state[tag === "button" ? "disabled" : "aria-disabled"] = tag === "button" ? true : "true";
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      ...state,
      "data-slot": "list-group-item",
      className: cn("list-group-item", action && "list-group-item-action", active && "active", disabled && "disabled", className, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <li
      data-slot="list-group-item"
      aria-current={active ? "true" : undefined}
      aria-disabled={disabled ? "true" : undefined}
      className={cn("list-group-item", active && "active", disabled && "disabled", className)}
      {...props}
    >
      {children}
    </li>
  );
}

export { ListGroup, ListGroupItem };
