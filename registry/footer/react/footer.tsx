import * as React from "react";
import { cn } from "@/lib/utils";

function Footer({ className, ...props }: React.ComponentProps<"footer">) {
  return <footer data-slot="footer" className={cn("footer", className)} {...props} />;
}

function FooterContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="footer-content" className={cn("footer-content", className)} {...props} />;
}

function FooterBrand({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="footer-brand" className={cn("footer-brand", className)} {...props} />;
}

function FooterDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="footer-description" className={cn("footer-description", className)} {...props} />;
}

/** The columns of links. Labeled "Footer" unless you pass another aria-label. */
function FooterNav({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="Footer" data-slot="footer-nav" className={cn("footer-nav", className)} {...props} />;
}

function FooterGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="footer-group" className={cn("footer-group", className)} {...props} />;
}

function FooterGroupLabel({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="footer-group-label" className={cn("footer-group-label", className)} {...props} />;
}

function FooterList({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="footer-list" className={cn("footer-list", className)} {...props} />;
}

type FooterLinkProps = React.ComponentProps<"a"> & {
  /** Render the single child element (e.g. a router <Link>) with the link's classes instead of an <a>. */
  asChild?: boolean;
};

function FooterLink({ className, asChild = false, children, ...props }: FooterLinkProps) {
  const classes = cn("footer-link", className);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      "data-slot": "footer-link",
      className: cn(classes, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <a data-slot="footer-link" className={classes} {...props}>
      {children}
    </a>
  );
}

function FooterBottom({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="footer-bottom" className={cn("footer-bottom", className)} {...props} />;
}

function FooterCopyright({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="footer-copyright" className={cn("footer-copyright", className)} {...props} />;
}

export {
  Footer,
  FooterContent,
  FooterBrand,
  FooterDescription,
  FooterNav,
  FooterGroup,
  FooterGroupLabel,
  FooterList,
  FooterLink,
  FooterBottom,
  FooterCopyright,
};
