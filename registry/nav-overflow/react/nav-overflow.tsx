"use client";

import * as React from "react";
import type { NavOverflow as BootstrapNavOverflow } from "bootstrap";
import { cn } from "@/lib/utils";

// A row of nav links that never wraps: Bootstrap's NavOverflow measures the row (a ResizeObserver
// on its own width) and moves the links that don't fit into the "More" menu, as menu items. React
// renders the links and the More toggle; Bootstrap hides and clones links, so keep the list's
// items stable (a key per link) rather than re-rendering them on every resize.

// Children passed from a Server Component can arrive as a lazy reference instead of an element
// (Next.js does this in development). asChild unwraps it before merging props into it.
function resolveChild(child: React.ReactNode): React.ReactNode {
  const lazy = child as { $$typeof?: symbol; _payload?: PromiseLike<React.ReactNode> } | null;
  return lazy?.$$typeof === Symbol.for("react.lazy") && typeof lazy._payload?.then === "function"
    ? React.use(lazy._payload)
    : child;
}

type NavOverflowProps = React.ComponentProps<"div"> & {
  /** Text of the toggle that opens the menu of hidden links. */
  moreLabel?: React.ReactNode;
  /** Links that always stay visible, counted from the start. */
  threshold?: number;
  /** Below this width (px, or a breakpoint name such as "md"), every link moves into the menu. */
  collapseBelow?: number | string;
};

function NavOverflow({ className, children, moreLabel = "More", threshold, collapseBelow, ref, ...props }: NavOverflowProps) {
  const root = React.useRef<HTMLDivElement>(null);

  // Bootstrap's JS is ESM and reads `document`, so it loads on the client, after mount.
  React.useEffect(() => {
    const el = root.current;
    let instance: BootstrapNavOverflow | undefined;
    let canceled = false;
    import("bootstrap").then(({ NavOverflow: Plugin }) => {
      if (canceled || !el) return;
      instance = Plugin.getOrCreateInstance(el);
    });
    return () => {
      canceled = true;
      if (!instance || !el) return;
      // dispose() removes the More item, which React rendered: put it back, so a remount
      // (React's Strict Mode runs effects twice) finds the markup React expects.
      const more = el.querySelector(".nav-overflow-item");
      const list = more?.parentElement;
      instance.dispose();
      if (more && list && !more.isConnected) list.append(more);
    };
  }, []);

  return (
    <div
      ref={(node) => {
        root.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-slot="nav-overflow"
      data-bs-toggle="nav-overflow"
      data-bs-threshold={threshold}
      data-bs-collapse-below={collapseBelow}
      className={cn("nav-overflow", className)}
      {...props}
    >
      <ul data-slot="nav-overflow-list" className="nav">
        {children}
        <li data-slot="nav-overflow-more" className="nav-item nav-overflow-item">
          <button
            type="button"
            className="nav-link nav-overflow-toggle"
            data-bs-toggle="menu"
            data-bs-placement="bottom-end"
            aria-expanded={false}
          >
            {moreLabel}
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
          <div className="menu nav-overflow-menu" />
        </li>
      </ul>
    </div>
  );
}

type NavOverflowItemProps = React.ComponentProps<"li"> & {
  /** Never move this link into the menu. */
  keep?: boolean;
};

function NavOverflowItem({ className, keep = false, ...props }: NavOverflowItemProps) {
  return <li data-slot="nav-overflow-item" className={cn("nav-item", keep && "nav-overflow-keep", className)} {...props} />;
}

type NavOverflowLinkProps = React.ComponentProps<"a"> & {
  /** The current page: foreground color, announced with aria-current="page". */
  active?: boolean;
  /** Render the single child (e.g. Next.js <Link>) with the link's props. */
  asChild?: boolean;
};

function NavOverflowLink({ className, active = false, asChild = false, children, ...props }: NavOverflowLinkProps) {
  const classes = cn("nav-link", active && "active", className);
  const attrs = {
    "data-slot": "nav-overflow-link",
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

export { NavOverflow, NavOverflowItem, NavOverflowLink };
