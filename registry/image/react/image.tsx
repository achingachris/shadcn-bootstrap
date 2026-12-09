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

export function imageVariants({
  fluid = false,
  thumbnail = false,
  className,
}: {
  fluid?: boolean;
  thumbnail?: boolean;
  className?: string;
} = {}) {
  return cn(fluid && "img-fluid", thumbnail && "img-thumbnail", className);
}

type ImageProps = React.ComponentProps<"img"> & {
  /** `.img-fluid`: never wider than the parent, height auto. */
  fluid?: boolean;
  /** `.img-thumbnail`: padded card-like frame (also responsive). */
  thumbnail?: boolean;
  /**
   * Render the single child element with these classes instead of an `<img>`.
   * Use with Next.js: `<Image asChild fluid><NextImage src="…" alt="…" width={…} height={…} /></Image>`.
   */
  asChild?: boolean;
};

function Image({ className, fluid = false, thumbnail = false, asChild = false, children, ...props }: ImageProps) {
  const classes = imageVariants({ fluid, thumbnail, className });
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      "data-slot": "image",
      className: cn(classes, children.props.className),
    } as React.Attributes & { className: string });
  }
  return <img data-slot="image" className={classes} {...props} />;
}

function Figure({ className, ...props }: React.ComponentProps<"figure">) {
  return <figure data-slot="figure" className={cn("figure", className)} {...props} />;
}

function FigureCaption({ className, ...props }: React.ComponentProps<"figcaption">) {
  return <figcaption data-slot="figure-caption" className={cn("figure-caption", className)} {...props} />;
}

/** Put `.img-*` classes on the nested `<Image>`, not on `<Picture>`. Prefer `next/image` with `asChild` in Next.js. */
function Picture({ className, ...props }: React.ComponentProps<"picture">) {
  return <picture data-slot="picture" className={cn(className)} {...props} />;
}

export { Image, Figure, FigureCaption, Picture };
