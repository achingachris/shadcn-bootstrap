"use client";

import * as React from "react";
import { connectMenu } from "@/components/ui/dropdown-menu-behavior";
import { cn } from "@/lib/utils";

// Each trigger is a Bootstrap dropdown toggle: a click opens the panel below it, Escape or an
// outside click closes it. Panels are grids: give NavigationMenuContent a width, and
// gridTemplateColumns for more than one column.

// Children passed from a Server Component can arrive as a lazy reference instead of an element
// (Next.js does this in development). asChild unwraps it before merging props into it.
function resolveChild(child: React.ReactNode): React.ReactNode {
  const lazy = child as { $$typeof?: symbol; _payload?: PromiseLike<React.ReactNode> } | null;
  return lazy?.$$typeof === Symbol.for("react.lazy") && typeof lazy._payload?.then === "function"
    ? React.use(lazy._payload)
    : child;
}

function NavigationMenu({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav data-slot="navigation-menu" className={cn("navigation-menu", className)} {...props} />;
}

function NavigationMenuList({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="navigation-menu-list" className={cn("nav navigation-menu-list", className)} {...props} />;
}

function NavigationMenuItem({ className, ref, ...props }: React.ComponentProps<"li">) {
  const root = React.useRef<HTMLLIElement>(null);
  React.useImperativeHandle(ref, () => root.current!);
  React.useEffect(() => connectMenu(root.current!), []);
  return <li ref={root} data-slot="navigation-menu-item" className={cn("nav-item navigation-menu-item", className)} {...props} />;
}

function navigationMenuTriggerStyle({ className }: { className?: string } = {}) {
  return cn("navigation-menu-trigger", className);
}

function NavigationMenuTrigger({ className, children, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="navigation-menu-trigger"
      data-bs-toggle="dropdown"
      data-bs-offset="0,6"
      aria-expanded={false}
      className={navigationMenuTriggerStyle({ className })}
      {...props}
    >
      {children}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
}

function NavigationMenuContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="navigation-menu-content" className={cn("dropdown-menu navigation-menu-content", className)} {...props} />;
}

type NavigationMenuLinkProps = React.ComponentProps<"a"> & {
  /** The current page: highlighted and announced with aria-current="page". */
  active?: boolean;
  /** Render the single child (e.g. Next.js <Link>) with the link's props. */
  asChild?: boolean;
};

function NavigationMenuLink({ className, active, asChild = false, children, ...props }: NavigationMenuLinkProps) {
  const classes = cn("navigation-menu-link", active && "active", className);
  const attrs = {
    "data-slot": "navigation-menu-link",
    "data-active": active || undefined,
    "aria-current": active ? ("page" as const) : undefined,
    ...props,
  };
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...attrs,
      className: cn(classes, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <a className={classes} {...attrs}>
      {children}
    </a>
  );
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
};
