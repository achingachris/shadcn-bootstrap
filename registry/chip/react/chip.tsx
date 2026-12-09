"use client";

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
  outline: "chip-outline",
} as const;

export type ChipVariant = keyof typeof variants;

export function chipVariants({ variant = "default", className }: { variant?: ChipVariant; className?: string } = {}) {
  return cn("chip", variants[variant], className);
}

type ChipProps = Omit<React.ComponentProps<"span">, "onClick"> & {
  variant?: ChipVariant;
  /** Selectable chip: renders a toggle <button> with aria-pressed. Controlled with onPressedChange. */
  pressed?: boolean;
  /** Selectable chip, uncontrolled: the initial pressed state. */
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  onClick?: React.MouseEventHandler<HTMLElement>;
  /** A <button> chip gets the disabled attribute; any other gets aria-disabled="true". */
  disabled?: boolean;
  /** Render the single child element (e.g. an <a> or a <button>) with the chip's classes. */
  asChild?: boolean;
};

/**
 * A static chip is a <span>. Give it pressed, defaultPressed or onPressedChange and it becomes a
 * toggle <button> (a filter chip). Put a ChipRemove inside a static chip to make it removable.
 */
function Chip({
  className,
  variant,
  pressed,
  defaultPressed,
  onPressedChange,
  onClick,
  disabled,
  asChild = false,
  children,
  ...props
}: ChipProps) {
  const [inner, setInner] = React.useState(defaultPressed ?? false);
  const selectable = pressed !== undefined || defaultPressed !== undefined || onPressedChange !== undefined;
  const on = pressed ?? inner;
  const classes = chipVariants({ variant, className });

  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    const disabledProps: Record<string, unknown> = disabled ? (children.type === "button" ? { disabled: true } : { "aria-disabled": "true" }) : {};
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      ...disabledProps,
      ...(onClick ? { onClick } : {}),
      "data-slot": "chip",
      className: cn(classes, children.props.className),
    } as React.Attributes & { className: string });
  }
  if (selectable) {
    return (
      <button
        type="button"
        data-slot="chip"
        aria-pressed={on}
        disabled={disabled}
        className={classes}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          if (pressed === undefined) setInner(!on);
          onPressedChange?.(!on);
        }}
        {...(props as React.ComponentProps<"button">)}
      >
        {children}
      </button>
    );
  }
  return (
    <span data-slot="chip" aria-disabled={disabled ? "true" : undefined} className={classes} onClick={onClick} {...props}>
      {children}
    </span>
  );
}

/** The remove button of a chip, with an X. Handle onClick to remove the chip. */
function ChipRemove({ className, children, type = "button", "aria-label": ariaLabel = "Remove", ...props }: React.ComponentProps<"button">) {
  return (
    <button type={type} data-slot="chip-remove" aria-label={ariaLabel} className={cn("chip-dismiss", className)} {...props}>
      {children ?? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      )}
    </button>
  );
}

export { Chip, ChipRemove };
