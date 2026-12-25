"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { connectDialog } from "@/components/ui/dialog-behavior";
import { cn } from "@/lib/utils";

// Bootstrap's Modal plugin (data-bs-toggle / data-bs-dismiss) opens and closes it. These
// components link the trigger, content, title and description by id.

// Children passed from a Server Component can arrive as a lazy reference instead of an element
// (Next.js does this in development). asChild unwraps it before merging props into it.
function resolveChild(child: React.ReactNode): React.ReactNode {
  const lazy = child as { $$typeof?: symbol; _payload?: PromiseLike<React.ReactNode> } | null;
  return lazy?.$$typeof === Symbol.for("react.lazy") && typeof lazy._payload?.then === "function"
    ? React.use(lazy._payload)
    : child;
}

const DialogContext = React.createContext<{ id: string } | null>(null);

function useDialogId() {
  return React.use(DialogContext)?.id;
}

/** Renders no element. Pass `id` to open it from elsewhere: `bootstrap.Modal.getOrCreateInstance("#id").show()`. */
function Dialog({ id, children }: { id?: string; children?: React.ReactNode }) {
  // useId() can hold characters that are not valid in a selector (":r0:" in React 19.0), and the
  // id is used as one in data-bs-target, so keep only word characters.
  const generated = React.useId().replace(/[^\w-]/g, "");
  const value = React.useMemo(() => ({ id: id ?? `dialog-${generated}` }), [id, generated]);
  return <DialogContext value={value}>{children}</DialogContext>;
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

function DialogTrigger({ asChild = false, children, ...props }: SlotProps) {
  const id = useDialogId();
  return slot(asChild, children, {
    ...props,
    "data-slot": "dialog-trigger",
    "data-bs-toggle": "modal",
    "data-bs-target": id ? `#${id}` : undefined,
    "aria-haspopup": "dialog",
    "aria-controls": id,
  });
}

function DialogClose({ asChild = false, children, ...props }: SlotProps) {
  return slot(asChild, children, { ...props, "data-slot": "dialog-close", "data-bs-dismiss": "modal" });
}

const noSubscription = () => () => {};

/**
 * Renders a .modal or .offcanvas into <body>: inside a transformed or positioned parent it would end
 * up under its backdrop. Drawer and Sheet use it too.
 */
function DialogPortal({ ref, ...props }: React.ComponentProps<"div">) {
  const element = React.useRef<HTMLDivElement>(null);
  const isClient = React.useSyncExternalStore(noSubscription, () => true, () => false);
  React.useImperativeHandle(ref, () => element.current!, [isClient]);
  React.useEffect(() => {
    if (element.current) return connectDialog(element.current);
  }, [isClient]);
  return isClient ? createPortal(<div ref={element} tabIndex={-1} {...props} />, document.body) : null;
}

/**
 * `ref`, `id`, `role`, aria-* and data-bs-* go to the .modal, everything else (such as a class or a
 * width) to the box in it, .modal-content.
 */
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ref,
  id: idProp,
  role,
  ...props
}: React.ComponentProps<"div"> & { showCloseButton?: boolean }) {
  const contextId = useDialogId();
  const id = idProp ?? contextId;
  const modalProps: Record<string, unknown> = {};
  const contentProps: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(props)) (/^(aria-|data-bs-)/.test(name) ? modalProps : contentProps)[name] = value;
  return (
    <DialogPortal
      ref={ref}
      className="modal fade"
      id={id}
      role={role}
      aria-labelledby={id && `${id}-title`}
      aria-describedby={id && `${id}-description`}
      {...modalProps}
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-auto">
        <div data-slot="dialog-content" className={cn("modal-content", className)} {...contentProps}>
          {children}
          {showCloseButton && (
            <button type="button" data-slot="dialog-close" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
          )}
        </div>
      </div>
    </DialogPortal>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dialog-header" className={cn("modal-header", className)} {...props} />;
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & { showCloseButton?: boolean }) {
  return (
    <div data-slot="dialog-footer" className={cn("modal-footer", className)} {...props}>
      {children}
      {showCloseButton && (
        <button type="button" data-slot="dialog-close" className="btn btn-outline-secondary" data-bs-dismiss="modal">
          Close
        </button>
      )}
    </div>
  );
}

function DialogTitle({ className, ...props }: React.ComponentProps<"h2">) {
  const id = useDialogId();
  return <h2 data-slot="dialog-title" id={id && `${id}-title`} className={cn("modal-title", className)} {...props} />;
}

function DialogDescription({ className, ...props }: React.ComponentProps<"p">) {
  const id = useDialogId();
  return (
    <p data-slot="dialog-description" id={id && `${id}-description`} className={cn("dialog-description", className)} {...props} />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
