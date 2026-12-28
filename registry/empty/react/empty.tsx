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

function Empty({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty" className={cn("empty", className)} {...props} />;
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-header" className={cn("empty-header", className)} {...props} />;
}

const mediaVariants = { default: "", icon: "empty-media-icon" } as const;

export type EmptyMediaVariant = keyof typeof mediaVariants;

function EmptyMedia({ className, variant = "default", ...props }: React.ComponentProps<"div"> & { variant?: EmptyMediaVariant }) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn("empty-media", mediaVariants[variant], className)}
      {...props}
    />
  );
}

type EmptyTitleProps = React.ComponentProps<"div"> & {
  /** Put the title's styles on the single child element, such as an <h2>, instead of a <div>. */
  asChild?: boolean;
};

function EmptyTitle({ className, asChild = false, children, ...props }: EmptyTitleProps) {
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      "data-slot": "empty-title",
      className: cn("empty-title", className, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <div data-slot="empty-title" className={cn("empty-title", className)} {...props}>
      {children}
    </div>
  );
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-description" className={cn("empty-description", className)} {...props} />;
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-content" className={cn("empty-content", className)} {...props} />;
}

export { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia };
