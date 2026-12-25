"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// Children passed from a Server Component can arrive as a lazy reference instead of an element
// (Next.js does this in development). asChild unwraps it before merging props into it.
function resolveChild(child: React.ReactNode): React.ReactNode {
  const lazy = child as { $$typeof?: symbol; _payload?: PromiseLike<React.ReactNode> } | null;
  return lazy?.$$typeof === Symbol.for("react.lazy") && typeof lazy._payload?.then === "function"
    ? React.use(lazy._payload)
    : child;
}

type CollapsibleContextValue = { contentId: string; open: boolean; disabled?: boolean };

const CollapsibleContext = React.createContext<CollapsibleContextValue | null>(null);

function useCollapsible() {
  const ctx = React.useContext(CollapsibleContext);
  if (!ctx) throw new Error("Collapsible parts must be used within <Collapsible>.");
  return ctx;
}

type CollapsibleProps = React.ComponentProps<"div"> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
};

/**
 * Bootstrap's Collapse plugin opens and closes the content (data-bs-toggle="collapse" on the trigger).
 * A click changes `open` / `onOpenChange` first; CollapsibleContent then plays the change.
 */
function Collapsible({ className, open, defaultOpen = false, onOpenChange, disabled, ref, ...props }: CollapsibleProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const isOpen = open ?? uncontrolled;
  // useId() can hold characters that are not valid in a selector (":r0:" in React 19.0), and the
  // id is used as one in data-bs-target, so keep only word characters.
  const contentId = `collapsible-${React.useId().replace(/[^\w-]/g, "")}`;
  const root = React.useRef<HTMLDivElement>(null);
  const latest = React.useRef({ isOpen, onOpenChange });
  latest.current = { isOpen, onOpenChange };

  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    const listener = (event: Event) => {
      // Nested collapsibles bubble their events through this one; only follow our own content.
      if ((event.target as HTMLElement).id !== contentId) return;
      const next = event.type.startsWith("show");
      // Already what `open` says: this is CollapsibleContent playing it.
      if (next === latest.current.isOpen) return;
      event.preventDefault();
      setUncontrolled(next);
      latest.current.onOpenChange?.(next);
    };
    el.addEventListener("show.bs.collapse", listener);
    el.addEventListener("hide.bs.collapse", listener);
    return () => {
      el.removeEventListener("show.bs.collapse", listener);
      el.removeEventListener("hide.bs.collapse", listener);
    };
  }, [contentId]);

  return (
    <CollapsibleContext value={{ contentId, open: isOpen, disabled }}>
      <div
        ref={(node) => {
          root.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        data-slot="collapsible"
        data-state={isOpen ? "open" : "closed"}
        className={cn("collapsible", className)}
        {...props}
      />
    </CollapsibleContext>
  );
}

type CollapsibleTriggerProps = React.ComponentProps<"button"> & {
  /** Put the trigger behavior on the single child element (e.g. a <Button>) instead of a <button>. */
  asChild?: boolean;
};

function CollapsibleTrigger({ asChild = false, children, ...props }: CollapsibleTriggerProps) {
  const { contentId, open, disabled } = useCollapsible();
  const trigger = {
    "data-slot": "collapsible-trigger",
    "data-state": open ? "open" : "closed",
    "data-bs-toggle": "collapse",
    "data-bs-target": `#${contentId}`,
    "aria-controls": contentId,
    "aria-expanded": open,
    disabled: disabled || undefined,
  };
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...trigger,
      ...props,
      className: cn(props.className, children.props.className),
    } as React.Attributes);
  }
  return (
    <button type="button" {...trigger} {...props}>
      {children}
    </button>
  );
}

function CollapsibleContent({ className, ref, ...props }: React.ComponentProps<"div">) {
  const { contentId, open } = useCollapsible();
  // Bootstrap swaps the classes itself while it animates, so `.show` follows once it is done.
  const [shown, setShown] = React.useState(open);
  const content = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = content.current;
    if (!el) return;
    const settle = (event: Event) => {
      if (event.target === el) setShown(event.type.startsWith("shown"));
    };
    el.addEventListener("shown.bs.collapse", settle);
    el.addEventListener("hidden.bs.collapse", settle);
    return () => {
      el.removeEventListener("shown.bs.collapse", settle);
      el.removeEventListener("hidden.bs.collapse", settle);
    };
  }, []);

  // Bootstrap's JS reads `document`, so it loads on the client. It ignores calls while it animates:
  // when `shown` settles on the wrong side, this runs again.
  React.useEffect(() => {
    if (open === shown) return;
    let canceled = false;
    import("bootstrap").then(({ Collapse }) => {
      if (canceled || !content.current) return;
      Collapse.getOrCreateInstance(content.current, { toggle: false })[open ? "show" : "hide"]();
    });
    return () => {
      canceled = true;
    };
  }, [open, shown]);

  React.useEffect(() => {
    const el = content.current;
    return () => {
      import("bootstrap").then(({ Collapse }) => {
        const dispose = () => el && Collapse.getInstance(el)?.dispose();
        // Bootstrap still finishes an animation after the element is gone, and needs its instance for that.
        if (!el?.classList.contains("collapsing")) return dispose();
        el.addEventListener("shown.bs.collapse", dispose);
        el.addEventListener("hidden.bs.collapse", dispose);
      });
    };
  }, []);

  return (
    <div
      ref={(node) => {
        content.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-slot="collapsible-content"
      data-state={open ? "open" : "closed"}
      id={contentId}
      className={cn("collapse", shown && "show", className)}
      {...props}
    />
  );
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
