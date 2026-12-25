"use client";

import * as React from "react";
import { connectDialog } from "@/components/ui/dialog-behavior";
import { cn } from "@/lib/utils";

// A site header on Bootstrap's .navbar. Below the `expand` breakpoint NavbarContent is a drawer that
// NavbarToggle opens; Bootstrap's Offcanvas plugin does that (data-bs-toggle="offcanvas"). From the
// breakpoint up, Bootstrap lays it out inline. These components only link the parts by id.

// Children passed from a Server Component can arrive as a lazy reference instead of an element
// (Next.js does this in development). asChild unwraps it before merging props into it.
function resolveChild(child: React.ReactNode): React.ReactNode {
  const lazy = child as { $$typeof?: symbol; _payload?: PromiseLike<React.ReactNode> } | null;
  return lazy?.$$typeof === Symbol.for("react.lazy") && typeof lazy._payload?.then === "function"
    ? React.use(lazy._payload)
    : child;
}

/** Render the single child element with these props and classes instead of the default tag. */
function slot(Tag: "a", asChild: boolean, className: string, children: React.ReactNode, props: Record<string, unknown>) {
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...props,
      className: cn(className, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <Tag className={className} {...props}>
      {children}
    </Tag>
  );
}

const NavbarContext = React.createContext<{ id: string } | null>(null);

function useNavbar() {
  const context = React.use(NavbarContext);
  if (!context) throw new Error("Navbar parts must be used within a <Navbar />.");
  return context;
}

type NavbarExpand = "sm" | "md" | "lg" | "xl" | "2xl" | "always" | "never";

function navbarExpandClass(expand: NavbarExpand) {
  if (expand === "always") return "navbar-expand";
  if (expand === "never") return null;
  return `navbar-expand-${expand === "2xl" ? "xxl" : expand}`;
}

type NavbarProps = React.ComponentProps<"nav"> & {
  /** Bootstrap breakpoint from which the links show inline. "never": always a drawer. */
  expand?: NavbarExpand;
  /** Stick to the top while the page scrolls, translucent with a blur. */
  sticky?: boolean;
};

function Navbar({ expand = "md", sticky = false, className, children, ...props }: NavbarProps) {
  // useId() can hold characters that are not valid in a selector (":r0:" in React 19.0), and the
  // id is used as one in data-bs-target, so keep only word characters.
  const id = `navbar-${React.useId().replace(/[^\w-]/g, "")}`;
  const context = React.useMemo(() => ({ id }), [id]);
  return (
    <NavbarContext value={context}>
      <nav
        data-slot="navbar"
        className={cn("navbar", navbarExpandClass(expand), sticky && "navbar-sticky", className)}
        {...props}
      >
        <div data-slot="navbar-container" className="container-fluid">
          {children}
        </div>
      </nav>
    </NavbarContext>
  );
}

type NavbarBrandProps = React.ComponentProps<"a"> & {
  /** Render the single child (e.g. Next.js <Link>) with the brand's props. */
  asChild?: boolean;
};

function NavbarBrand({ className, asChild = false, children, ...props }: NavbarBrandProps) {
  return slot("a", asChild, cn("navbar-brand", className), children, { "data-slot": "navbar-brand", ...props });
}

/** Opens the drawer below the expand breakpoint; hidden from it up. Children replace the menu icon. */
function NavbarToggle({ className, children, ...props }: React.ComponentProps<"button">) {
  const { id } = useNavbar();
  return (
    <button
      type="button"
      data-slot="navbar-toggle"
      data-bs-toggle="offcanvas"
      data-bs-target={`#${id}`}
      aria-controls={id}
      aria-haspopup="dialog"
      aria-label="Toggle navigation"
      className={cn("btn btn-text btn-icon navbar-toggler", className)}
      {...props}
    >
      {children ?? (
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
          <path d="M4 12h16" />
          <path d="M4 18h16" />
          <path d="M4 6h16" />
        </svg>
      )}
    </button>
  );
}

type NavbarContentProps = React.ComponentProps<"div"> & {
  /** Side the drawer opens from (logical: "left" is the start side, so it flips under dir="rtl"). */
  side?: "left" | "right";
  /** Title of the drawer. Hidden once the navbar expands. */
  heading?: React.ReactNode;
};

/** The links and anything else that moves into the drawer on small widths. */
function NavbarContent({ side = "left", heading = "Menu", className, children, ref, ...props }: NavbarContentProps) {
  const { id } = useNavbar();
  const root = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (root.current) return connectDialog(root.current);
  }, []);

  return (
    <div
      ref={(node) => {
        root.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-slot="navbar-content"
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className={cn("offcanvas navbar-content", side === "right" ? "offcanvas-end" : "offcanvas-start", className)}
      {...props}
    >
      <div className="offcanvas-header">
        <h2 className="offcanvas-title" id={`${id}-title`}>
          {heading}
        </h2>
        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close" />
      </div>
      <div className="offcanvas-body">{children}</div>
    </div>
  );
}

function NavbarNav({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="navbar-nav" className={cn("nav navbar-nav", className)} {...props} />;
}

function NavbarItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="navbar-item" className={cn("nav-item", className)} {...props} />;
}

type NavbarLinkProps = React.ComponentProps<"a"> & {
  /** The current page: foreground color, announced with aria-current="page". */
  active?: boolean;
  /** Render the single child (e.g. Next.js <Link>) with the link's props. */
  asChild?: boolean;
};

function NavbarLink({ className, active = false, asChild = false, children, ...props }: NavbarLinkProps) {
  return slot("a", asChild, cn("nav-link", active && "active", className), children, {
    "data-slot": "navbar-link",
    "data-active": active || undefined,
    "aria-current": active ? "page" : undefined,
    ...props,
  });
}

/** The end of the row (search, theme switch, user menu). Stays outside the drawer. */
function NavbarActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="navbar-actions" className={cn("navbar-actions", className)} {...props} />;
}

export { Navbar, NavbarBrand, NavbarToggle, NavbarContent, NavbarNav, NavbarItem, NavbarLink, NavbarActions, useNavbar };
