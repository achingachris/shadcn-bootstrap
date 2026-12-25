"use client";

import * as React from "react";
import { DialogPortal } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

// Children passed from a Server Component can arrive as a lazy reference instead of an element
// (Next.js does this in development). asChild unwraps it before merging props into it.
function resolveChild(child: React.ReactNode): React.ReactNode {
  const lazy = child as { $$typeof?: symbol; _payload?: PromiseLike<React.ReactNode> } | null;
  return lazy?.$$typeof === Symbol.for("react.lazy") && typeof lazy._payload?.then === "function"
    ? React.use(lazy._payload)
    : child;
}

type SheetSide = "top" | "right" | "bottom" | "left";

// right/left map to Bootstrap's logical end/start, so they swap sides under dir="rtl".
const sides = { top: "offcanvas-top", right: "offcanvas-end", bottom: "offcanvas-bottom", left: "offcanvas-start" } as const;

// Bootstrap's Offcanvas plugin (data-bs-toggle / data-bs-dismiss) opens and closes it. These
// components link the parts by id.
const SheetContext = React.createContext<{ id: string } | null>(null);

function useSheetId() {
  return React.use(SheetContext)?.id;
}

/** Renders no element. Pass `id` to open it from elsewhere: `bootstrap.Offcanvas.getOrCreateInstance("#id").show()`. */
function Sheet({ id, children }: { id?: string; children?: React.ReactNode }) {
  // useId() can hold characters that are not valid in a selector (":r0:" in React 19.0), and the
  // id is used as one in data-bs-target, so keep only word characters.
  const generated = React.useId().replace(/[^\w-]/g, "");
  const value = React.useMemo(() => ({ id: id ?? `sheet-${generated}` }), [id, generated]);
  return <SheetContext value={value}>{children}</SheetContext>;
}

type SlotProps = React.ComponentProps<"button"> & {
  /** Render the single child element (e.g. a <Button>) with these attributes instead of a <button>. */
  asChild?: boolean;
};

function slot(asChild: boolean, children: React.ReactNode, props: Record<string, unknown>) {
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement(children)) return React.cloneElement(children, props as React.Attributes);
  return (
    <button type="button" {...props}>
      {children}
    </button>
  );
}

function SheetTrigger({ asChild = false, children, ...props }: SlotProps) {
  const id = useSheetId();
  return slot(asChild, children, {
    ...props,
    "data-slot": "sheet-trigger",
    "data-bs-toggle": "offcanvas",
    "data-bs-target": id ? `#${id}` : undefined,
    "aria-haspopup": "dialog",
    "aria-controls": id,
  });
}

function SheetClose({ asChild = false, children, ...props }: SlotProps) {
  return slot(asChild, children, { ...props, "data-slot": "sheet-close", "data-bs-dismiss": "offcanvas" });
}

/** Labelled by its SheetTitle (required) and described by its SheetDescription (optional). */
function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: React.ComponentProps<"div"> & { side?: SheetSide; showCloseButton?: boolean }) {
  const id = useSheetId();
  return (
    <DialogPortal
      data-slot="sheet-content"
      data-side={side}
      id={id}
      aria-labelledby={id && `${id}-title`}
      aria-describedby={id && `${id}-description`}
      className={cn("offcanvas sheet", sides[side], className)}
      {...props}
    >
      {children}
      {showCloseButton && (
        <button type="button" data-slot="sheet-close" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close" />
      )}
    </DialogPortal>
  );
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-header" className={cn("offcanvas-header", className)} {...props} />;
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-footer" className={cn("drawer-footer", className)} {...props} />;
}

function SheetTitle({ className, ...props }: React.ComponentProps<"h2">) {
  const id = useSheetId();
  return <h2 data-slot="sheet-title" id={id && `${id}-title`} className={cn("offcanvas-title", className)} {...props} />;
}

function SheetDescription({ className, ...props }: React.ComponentProps<"p">) {
  const id = useSheetId();
  return (
    <p data-slot="sheet-description" id={id && `${id}-description`} className={cn("drawer-description", className)} {...props} />
  );
}

export { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger };
