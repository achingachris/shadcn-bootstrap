"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// The content shows while the pointer is over the card or focus is inside it (CSS). Escape hides
// it (data-dismissed) until the pointer comes back or focus moves in from outside. The key is
// heard on the document: a card opened by hover has no focus inside it to receive the event.

// Children passed from a Server Component can arrive as a lazy reference instead of an element
// (Next.js does this in development). asChild unwraps it before merging props into it.
function resolveChild(child: React.ReactNode): React.ReactNode {
  const lazy = child as { $$typeof?: symbol; _payload?: PromiseLike<React.ReactNode> } | null;
  return lazy?.$$typeof === Symbol.for("react.lazy") && typeof lazy._payload?.then === "function"
    ? React.use(lazy._payload)
    : child;
}

type HoverCardProps = React.ComponentProps<"div"> & {
  /** ms before the card opens (default 700). */
  openDelay?: number;
  /** ms before the card closes (default 300). */
  closeDelay?: number;
};

function HoverCard({ className, openDelay, closeDelay, style, onPointerEnter, onFocus, ref, ...props }: HoverCardProps) {
  const [dismissed, setDismissed] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && root.current?.matches(":hover, :focus-within")) setDismissed(true);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);
  const delays: Record<string, string> = {};
  if (openDelay !== undefined) delays["--sb-hover-card-open-delay"] = `${openDelay}ms`;
  if (closeDelay !== undefined) delays["--sb-hover-card-close-delay"] = `${closeDelay}ms`;
  return (
    <div
      ref={(node) => {
        root.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-slot="hover-card"
      data-dismissed={dismissed || undefined}
      className={cn("hover-card", className)}
      style={{ ...delays, ...style }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        setDismissed(false);
      }}
      onFocus={(event) => {
        onFocus?.(event);
        if (!event.currentTarget.contains(event.relatedTarget)) setDismissed(false);
      }}
      {...props}
    />
  );
}

type HoverCardTriggerProps = React.ComponentProps<"a"> & {
  /** Render the single child element (e.g. a <Button>) as the trigger instead of an <a>. */
  asChild?: boolean;
};

function HoverCardTrigger({ className, asChild = false, children, ...props }: HoverCardTriggerProps) {
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      "data-slot": "hover-card-trigger",
      className: cn("hover-card-trigger", children.props.className, className),
    } as React.Attributes & { className: string });
  }
  return (
    <a data-slot="hover-card-trigger" className={cn("hover-card-trigger", className)} {...props}>
      {children}
    </a>
  );
}

type HoverCardContentProps = React.ComponentProps<"div"> & {
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  /** Gap to the trigger in px (default 4). */
  sideOffset?: number;
};

function HoverCardContent({ className, side, align, sideOffset, style, ...props }: HoverCardContentProps) {
  return (
    <div
      data-slot="hover-card-content"
      data-side={side === "bottom" ? undefined : side}
      data-align={align === "center" ? undefined : align}
      className={cn("popover hover-card-content", className)}
      style={sideOffset === undefined ? style : ({ "--sb-hover-card-offset": `${sideOffset}px`, ...style } as React.CSSProperties)}
      {...props}
    />
  );
}

export { HoverCard, HoverCardTrigger, HoverCardContent };
