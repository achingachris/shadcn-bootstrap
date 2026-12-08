"use client";

import * as React from "react";
import type { ScrollSpy as BootstrapScrollSpy } from "bootstrap";
import { cn } from "@/lib/utils";

// An "On this page" table of contents. Bootstrap's ScrollSpy watches the sections the links point
// to (#ids) and marks the link of the one in view with .active. It runs on the element that
// scrolls: the page by default, or `container` (a selector or a ref) for a scrolling box.

type ScrollspyProps = React.ComponentProps<"nav"> & {
  /** The element that scrolls: a CSS selector or a ref. Default: the page. */
  container?: string | React.RefObject<HTMLElement | null>;
  /** Where the activation line sits, from the top of the scroll area: "12%" (default) or "96px" (below a sticky header). */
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
      instance = ScrollSpy.getOrCreateInstance(scroller, { target, smoothScroll, ...(topMargin ? { topMargin } : {}) });
    });
    return () => {
      canceled = true;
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
