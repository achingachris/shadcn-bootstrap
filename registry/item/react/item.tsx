import * as React from "react";
import { cn } from "@/lib/utils";

const variants = {
  default: "",
  outline: "item-outline",
  muted: "item-muted",
} as const;

const sizes = {
  default: "",
  sm: "item-sm",
} as const;

const mediaVariants = {
  default: "",
  icon: "item-media-icon",
  image: "item-media-image",
} as const;

export type ItemVariant = keyof typeof variants;
export type ItemSize = keyof typeof sizes;
export type ItemMediaVariant = keyof typeof mediaVariants;

export function itemVariants({
  variant = "default",
  size = "default",
  className,
}: { variant?: ItemVariant; size?: ItemSize; className?: string } = {}) {
  return cn("item", variants[variant], sizes[size], className);
}

function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="list" data-slot="item-group" className={cn("item-group", className)} {...props} />;
}

function ItemSeparator({ className, ...props }: React.ComponentProps<"hr">) {
  return <hr data-slot="item-separator" className={cn("item-separator", className)} {...props} />;
}

type ItemProps = React.ComponentProps<"div"> & {
  variant?: ItemVariant;
  size?: ItemSize;
  /** Render the single child element (e.g. an <a>) with the item's classes instead of a <div>. */
  asChild?: boolean;
};

function Item({ className, variant = "default", size = "default", asChild = false, children, ...props }: ItemProps) {
  const classes = itemVariants({ variant, size, className });
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      "data-slot": "item",
      "data-variant": variant,
      "data-size": size,
      className: cn(classes, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <div data-slot="item" data-variant={variant} data-size={size} className={classes} {...props}>
      {children}
    </div>
  );
}

function ItemMedia({ className, variant = "default", ...props }: React.ComponentProps<"div"> & { variant?: ItemMediaVariant }) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn("item-media", mediaVariants[variant], className)}
      {...props}
    />
  );
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-content" className={cn("item-content", className)} {...props} />;
}

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-title" className={cn("item-title", className)} {...props} />;
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="item-description" className={cn("item-description", className)} {...props} />;
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-actions" className={cn("item-actions", className)} {...props} />;
}

function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-header" className={cn("item-header", className)} {...props} />;
}

function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-footer" className={cn("item-footer", className)} {...props} />;
}

export {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
};
