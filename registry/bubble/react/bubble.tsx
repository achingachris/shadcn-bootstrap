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
  secondary: "bubble-secondary",
  muted: "bubble-muted",
  tinted: "bubble-tinted",
  outline: "bubble-outline",
  ghost: "bubble-ghost",
  destructive: "bubble-destructive",
} as const;

const aligns = {
  start: "",
  end: "bubble-end",
} as const;

export type BubbleVariant = keyof typeof variants;
export type BubbleAlign = keyof typeof aligns;
export type BubbleReactionsSide = "top" | "bottom";
export type BubbleReactionsAlign = "start" | "end";

export function bubbleVariants({
  variant = "default",
  align = "start",
  className,
}: { variant?: BubbleVariant; align?: BubbleAlign; className?: string } = {}) {
  return cn("bubble", variants[variant], aligns[align], className);
}

function BubbleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="bubble-group" className={cn("bubble-group", className)} {...props} />;
}

type BubbleProps = React.ComponentProps<"div"> & {
  variant?: BubbleVariant;
  align?: BubbleAlign;
};

function Bubble({ className, variant = "default", align = "start", ...props }: BubbleProps) {
  return (
    <div
      data-slot="bubble"
      data-variant={variant}
      data-align={align}
      className={bubbleVariants({ variant, align, className })}
      {...props}
    />
  );
}

type BubbleContentProps = React.ComponentProps<"div"> & {
  /** Render the single child element (e.g. a <button> or <a>) with the content classes. */
  asChild?: boolean;
};

function BubbleContent({ className, asChild = false, children, ...props }: BubbleContentProps) {
  const classes = cn("bubble-content", className);
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      "data-slot": "bubble-content",
      className: cn(classes, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <div data-slot="bubble-content" className={classes} {...props}>
      {children}
    </div>
  );
}

type BubbleReactionsProps = React.ComponentProps<"div"> & {
  side?: BubbleReactionsSide;
  align?: BubbleReactionsAlign;
};

function BubbleReactions({
  className,
  side = "bottom",
  align = "end",
  ...props
}: BubbleReactionsProps) {
  return (
    <div
      data-slot="bubble-reactions"
      data-side={side}
      data-align={align}
      className={cn("bubble-reactions", className)}
      {...props}
    />
  );
}

export { Bubble, BubbleGroup, BubbleContent, BubbleReactions };
