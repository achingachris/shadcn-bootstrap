"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const FOCUSABLE = ":is(a[href], button, input, select, textarea, summary, [tabindex]):not(:disabled, [tabindex='-1'])";

/**
 * Scrolls sideways when it's too wide for its container. The container is then a tab stop, so the arrow
 * keys can scroll it in every browser, unless something in the table takes focus already. It's named
 * by the table's aria-label or aria-labelledby, or its caption.
 */
function Table({ className, ...props }: React.ComponentProps<"table">) {
  const container = React.useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = React.useState(false);
  const [caption, setCaption] = React.useState<string>();

  React.useEffect(() => {
    const el = container.current;
    if (!el) return;
    const measure = () => {
      setScrolls(el.scrollWidth > el.clientWidth && !el.querySelector(FOCUSABLE));
      setCaption(el.querySelector("caption")?.textContent?.trim());
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, []);

  const label = props["aria-label"] ?? (props["aria-labelledby"] ? undefined : caption || "Table");
  return (
    <div
      ref={container}
      data-slot="table-container"
      className="table-container"
      {...(scrolls && { tabIndex: 0, role: "group", "aria-label": label, "aria-labelledby": props["aria-labelledby"] })}
    >
      <table data-slot="table" className={cn("table", className)} {...props} />
    </div>
  );
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={className} {...props} />;
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={className} {...props} />;
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return <tfoot data-slot="table-footer" className={className} {...props} />;
}

/** Set data-state="selected" to highlight a selected row. */
function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return <tr data-slot="table-row" className={className} {...props} />;
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return <th data-slot="table-head" className={className} {...props} />;
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return <td data-slot="table-cell" className={className} {...props} />;
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={className} {...props} />;
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption };
