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

type CardProps = React.ComponentProps<"div"> & {
  /** `sm` tightens every inset. */
  size?: "default" | "sm";
  /**
   * `subtle` tints the caps with the card's theme instead of filling them; `translucent` lets
   * what is behind the card show through, blurred. A theme is a class: `className="theme-primary"`.
   */
  variant?: "default" | "subtle" | "translucent";
  /** `horizontal` lays the parts out in a row, for an image beside the content. */
  orientation?: "vertical" | "horizontal";
};

/**
 * Bootstrap's card: parts stack with a rule between them, and the card has no padding of its own.
 * A CardHeader that holds a CardTitle or a CardDescription is shadcn/ui's header, with no fill and
 * no rule, and the card's CardFooter matches it. A CardHeader with a plain label is Bootstrap's cap.
 *
 * <Card>
 *   <CardImage position="top" src="…" alt="…" />
 *   <CardHeader>
 *     <CardTitle>…</CardTitle>
 *     <CardDescription>…</CardDescription>
 *     <CardAction>…</CardAction>
 *   </CardHeader>
 *   <CardContent>…</CardContent>
 *   <CardFooter>…</CardFooter>
 * </Card>
 */
function Card({ className, size = "default", variant = "default", orientation = "vertical", ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "card",
        size === "sm" && "card-sm",
        variant === "subtle" && "card-subtle",
        variant === "translucent" && "card-translucent",
        orientation === "horizontal" && "card-row",
        className,
      )}
      {...props}
    />
  );
}

/** A title, description and action (shadcn/ui's header), or a plain label (Bootstrap's cap). */
function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-header" className={cn("card-header", className)} {...props} />;
}

type CardTitleProps = React.ComponentProps<"div"> & {
  /** Put the title's styles on the single child element, such as an <h2>, instead of a <div>. */
  asChild?: boolean;
};

function CardTitle({ className, asChild = false, children, ...props }: CardTitleProps) {
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      "data-slot": "card-title",
      className: cn("card-title", className, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <div data-slot="card-title" className={cn("card-title", className)} {...props}>
      {children}
    </div>
  );
}

/** Muted text under the title in a CardHeader. */
function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-description" className={cn("card-description", className)} {...props} />;
}

/** Muted text under the title in a CardContent (Bootstrap's .card-subtitle). */
function CardSubtitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-subtitle" className={cn("card-subtitle", className)} {...props} />;
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-action" className={cn("card-action", className)} {...props} />;
}

/** The padded part of the card (Bootstrap's .card-body). A card can have several. */
function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("card-body", className)} {...props} />;
}

function CardText({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="card-text" className={cn("card-text", className)} {...props} />;
}

/** A row under the content. `className="border-top"` adds a rule above it in a shadcn/ui card. */
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-footer" className={cn("card-footer", className)} {...props} />;
}

const imagePositions = {
  top: "card-img-top",
  bottom: "card-img-bottom",
  start: "card-img-start",
  end: "card-img-end",
} as const;

type CardImageProps = React.ComponentProps<"img"> & {
  /**
   * Where the image sits flush with the card's edge: `top` or `bottom`, or `start` or `end` in a
   * horizontal card. Leave it unset for an image inside CardContent, or under a CardImageOverlay.
   */
  position?: keyof typeof imagePositions;
};

function CardImage({ className, position, alt = "", ...props }: CardImageProps) {
  return <img data-slot="card-image" alt={alt} className={cn(position ? imagePositions[position] : "card-img", className)} {...props} />;
}

/** Content laid over a CardImage that is a direct child of the Card. */
function CardImageOverlay({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-image-overlay" className={cn("card-img-overlay", className)} {...props} />;
}

/**
 * Cards joined in a row, with equal heights. The row starts when the group's container is 576px
 * wide, so put it in a query container: `<div className="contains-inline"><CardGroup>…`.
 */
function CardGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-group" className={cn("card-group", className)} {...props} />;
}

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardSubtitle,
  CardAction,
  CardContent,
  CardText,
  CardFooter,
  CardImage,
  CardImageOverlay,
  CardGroup,
};
