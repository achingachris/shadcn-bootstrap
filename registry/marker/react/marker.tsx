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
  border: "marker-border",
  separator: "marker-separator",
} as const;

export type MarkerVariant = keyof typeof variants;

export function markerVariants({
  variant = "default",
  className,
}: { variant?: MarkerVariant; className?: string } = {}) {
  return cn("marker", variants[variant], className);
}

type MarkerProps = React.ComponentProps<"div"> & {
  variant?: MarkerVariant;
  /** Render the single child element (e.g. an <a> or <button>) with the marker classes. */
  asChild?: boolean;
};

function Marker({ className, variant = "default", asChild = false, children, ...props }: MarkerProps) {
  const classes = markerVariants({ variant, className });
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      "data-slot": "marker",
      "data-variant": variant,
      className: cn(classes, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <div data-slot="marker" data-variant={variant} className={classes} {...props}>
      {children}
    </div>
  );
}

function MarkerIcon({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="marker-icon" aria-hidden="true" className={cn("marker-icon", className)} {...props} />;
}

function MarkerContent({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="marker-content" className={cn("marker-content", className)} {...props} />;
}

export { Marker, MarkerIcon, MarkerContent };
