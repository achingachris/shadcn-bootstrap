"use client";

import * as React from "react";
import type { ScrollSpy as BootstrapScrollSpy } from "bootstrap";
import { cn } from "@/lib/utils";

// An "On this page" table of contents. Bootstrap's ScrollSpy watches the sections the links point
// to (#ids) and marks the link of the one in view with .active. It runs on the element that
// scrolls: the page by default, or `container` (a selector or a ref) for a scrolling box.
// Bootstrap keeps one ScrollSpy per element, so two Scrollspys on one page need two containers:
// give the second one an element around the sections that doesn't scroll ("main"), which
// follows the page's scroll too.

/** The nav an existing ScrollSpy marks (Bootstrap resolves its `target` option to an element). */
const spiedNav = (spy: BootstrapScrollSpy) => (spy as unknown as { _config: { target: Element } })._config.target;

type ScrollspyProps = React.ComponentProps<"nav"> & {
  /**
   * The element that holds the sections: a CSS selector or a ref. A scrolling box, or any element
   * around the sections that doesn't scroll (the page scrolls then). Default: the page (<body>).
   */
  container?: string | React.RefObject<HTMLElement | null>;
  /** The strip at the top of the scroll area to leave out, such as "96px" under a sticky header. Default: none. */
  topMargin?: string;
  /** Scroll smoothly to a section when its link is clicked. */
  smoothScroll?: boolean;
};

function Scrollspy({ className, container, topMargin, smoothScroll = false, ref, ...props }: ScrollspyProps) {
  const nav = React.useRef<HTMLElement>(null);

  // Bootstrap's JS is ESM and reads `document`, so it loads on the client, after mount.
  React.useEffect(() => {
    let instance: BootstrapScrollSpy | undefined;
    let canceled = false;
    const target = nav.current;
    const scroller =
      typeof container === "string" ? document.querySelector<HTMLElement>(container) : container ? container.current : document.body;
    import("bootstrap").then(({ ScrollSpy }) => {
      if (canceled || !target || !scroller) return;
      // An instance already there was set up by Bootstrap's data API (data-bs-spy on the
      // container) or by another Scrollspy. Leave it alone: disposing it would stop that one.
      const existing = ScrollSpy.getInstance(scroller);
      if (existing) {
        if (spiedNav(existing) !== target) {
          console.warn(
            "Scrollspy: this container already spies another nav, and Bootstrap keeps one ScrollSpy per element. Give this Scrollspy another `container`, such as an element around the sections (\"main\").",
            scroller,
          );
        }
        return;
      }
      instance = new ScrollSpy(scroller, { target, smoothScroll, ...(topMargin ? { rootMargin: `-${topMargin} 0px -25%` } : {}) });
    });
    return () => {
      canceled = true;
      // Only the instance this component created.
      instance?.dispose();
    };
  }, [container, topMargin, smoothScroll]);

  return (
    <nav
      ref={(node) => {
        nav.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-slot="scrollspy"
      className={cn("nav scrollspy", className)}
      {...props}
    />
  );
}

function ScrollspyTitle({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="scrollspy-title" className={cn("scrollspy-title", className)} {...props} />;
}

type ScrollspyLinkProps = React.ComponentProps<"a"> & {
  /** Heading level under the top one: 2 and 3 indent the link. */
  depth?: 1 | 2 | 3;
};

/** A link to a section: href="#section-id". */
function ScrollspyLink({ className, depth = 1, ...props }: ScrollspyLinkProps) {
  return (
    <a
      data-slot="scrollspy-link"
      data-depth={depth > 1 ? depth : undefined}
      className={cn("nav-link scrollspy-link", className)}
      {...props}
    />
  );
}

export { Scrollspy, ScrollspyTitle, ScrollspyLink };
