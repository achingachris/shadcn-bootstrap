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

type TypographyProps = React.ComponentProps<"div"> & {
  /** Render the single child element (e.g. an <article>) with the prose class instead of a <div>. */
  asChild?: boolean;
};

/**
 * A .prose container: plain h1 to h4, p, a, blockquote, lists, tables and inline code inside it get
 * shadcn's typography. Works for Markdown or CMS HTML too, since nothing inside needs a class.
 */
function Typography({ className, asChild = false, children, ...props }: TypographyProps) {
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      "data-slot": "typography",
      className: cn("prose", className, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <div data-slot="typography" className={cn("prose", className)} {...props}>
      {children}
    </div>
  );
}

function TypographyLead({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="typography-lead" className={cn("lead", className)} {...props} />;
}

function TypographyLarge({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="typography-large" className={cn("text-large", className)} {...props} />;
}

function TypographySmall({ className, ...props }: React.ComponentProps<"small">) {
  return <small data-slot="typography-small" className={cn("text-small", className)} {...props} />;
}

function TypographyMuted({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="typography-muted" className={cn("small text-body-secondary", className)} {...props} />;
}

export { Typography, TypographyLead, TypographyLarge, TypographySmall, TypographyMuted };
