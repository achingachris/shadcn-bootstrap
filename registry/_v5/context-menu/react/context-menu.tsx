"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";
import { connectMenu } from "@/components/ui/dropdown-menu-behavior";

// The menu is dropdown-menu's. ContextMenu renders a hidden 0x0 toggle
// (.context-menu-anchor); on right click, ContextMenuTrigger moves it to the pointer
// (or to the focused element, for the keyboard) and clicks it, so Bootstrap's Dropdown opens the menu there.

// Children passed from a Server Component can arrive as a lazy reference instead of an element
// (Next.js does this in development). asChild unwraps it before merging props into it.
function resolveChild(child: React.ReactNode): React.ReactNode {
  const lazy = child as { $$typeof?: symbol; _payload?: PromiseLike<React.ReactNode> } | null;
  return lazy?.$$typeof === Symbol.for("react.lazy") && typeof lazy._payload?.then === "function"
    ? React.use(lazy._payload)
    : child;
}

const anchorOf = (trigger: Element) =>
  trigger.closest(".context-menu")?.querySelector<HTMLElement>(":scope > .context-menu-anchor");

// What gets focus back when the menu closes: the trigger, or what had focus inside it.
let returnTo: HTMLElement | undefined;

/** Move the anchor to the pointer and open (or reopen) the menu there. */
function openContextMenu(trigger: Element, x: number, y: number) {
  const anchor = anchorOf(trigger);
  if (!anchor) return false;
  anchor.style.left = "0px";
  anchor.style.top = "0px";
  const origin = anchor.getBoundingClientRect(); // corrects for transformed ancestors
  anchor.style.left = `${x - origin.left}px`;
  anchor.style.top = `${y - origin.top}px`;
  if (anchor.getAttribute("aria-expanded") === "true") anchor.click(); // close, then reopen at the new point
  returnTo = trigger as HTMLElement;
  anchor.click();
  return true;
}

/** Shift+F10 or the Menu key: open the menu over the focused element, on its first item. */
function openFromKeyboard(trigger: Element, focused: HTMLElement) {
  const anchor = anchorOf(trigger);
  if (!anchor) return false;
  const box = focused.getBoundingClientRect();
  const top = Math.max(box.top, 0);
  const bottom = Math.min(box.bottom, window.innerHeight);
  anchor.addEventListener(
    "shown.bs.dropdown",
    // The area can hold a menu of its own, such as a Dropdown Menu: only look in the one after it.
    () => trigger.closest(".context-menu")?.querySelector<HTMLElement>(":scope > .dropdown-menu .dropdown-item:not(.disabled, :disabled)")?.focus(),
    { once: true },
  );
  openContextMenu(trigger, box.left + box.width / 2, (top + bottom) / 2);
  returnTo = focused;
  // Some browsers also send contextmenu for these keys, on Windows only once the key is up. It would
  // now reach the menu's item and open the browser's own menu on top.
  const controller = new AbortController();
  const options = { capture: true, signal: controller.signal };
  window.addEventListener("contextmenu", (event) => (event.preventDefault(), event.stopPropagation()), options);
  window.addEventListener("keyup", () => setTimeout(() => controller.abort(), 100), options);
  return true;
}

/** Bootstrap leaves focus on the hidden anchor (Escape) or in the menu when it closes. Move it back to where it was. */
function restoreFocus(root: HTMLElement): () => void {
  const controller = new AbortController();
  const { signal } = controller;
  const anchor = root.querySelector<HTMLElement>(":scope > .context-menu-anchor");
  let inside = false;
  anchor?.addEventListener("hide.bs.dropdown", (event) => {
    if (event.target === anchor) inside = !!document.activeElement?.closest(".dropdown-menu") || document.activeElement === anchor;
  }, { signal });
  anchor?.addEventListener("hidden.bs.dropdown", (event) => {
    if (event.target !== anchor) return;
    requestAnimationFrame(() => {
      const active = document.activeElement;
      const lost = !active || active === document.body || active === anchor || !!active.closest(".dropdown-menu");
      if (inside && lost && anchor.getAttribute("aria-expanded") !== "true") returnTo?.focus({ preventScroll: true });
    });
  }, { signal });
  return () => controller.abort();
}

function ContextMenu({ className, children, ref, ...props }: React.ComponentProps<"div">) {
  const root = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => root.current!);
  React.useEffect(() => connectMenu(root.current!, () => returnTo), []);
  React.useEffect(() => restoreFocus(root.current!), []);
  return (
    <div ref={root} data-slot="context-menu" className={cn("context-menu", className)} {...props}>
      <button
        type="button"
        className="context-menu-anchor"
        data-bs-toggle="dropdown"
        aria-haspopup="menu"
        aria-expanded={false}
        aria-label="Open context menu"
        tabIndex={-1}
      />
      {children}
    </div>
  );
}

type ContextMenuTriggerProps = React.ComponentProps<"div"> & {
  /** Render the single child element as the right-click area. */
  asChild?: boolean;
  disabled?: boolean;
};

/**
 * The area the menu belongs to. It takes focus, and Shift+F10 or the Menu key opens the menu there,
 * so give it an aria-label that says what it is ("Photo"). With asChild the child keeps its own role.
 */
function ContextMenuTrigger({ className, asChild = false, disabled, onContextMenu, onKeyDown, children, ...props }: ContextMenuTriggerProps) {
  const handler = (event: React.MouseEvent<HTMLElement>) => {
    onContextMenu?.(event as React.MouseEvent<HTMLDivElement>);
    if (disabled || event.defaultPrevented) return;
    if (openContextMenu(event.currentTarget, event.clientX, event.clientY)) event.preventDefault();
  };
  const keyHandler = (event: React.KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event as React.KeyboardEvent<HTMLDivElement>);
    if (disabled || event.defaultPrevented) return;
    if (event.key !== "ContextMenu" && !(event.key === "F10" && event.shiftKey)) return;
    if (openFromKeyboard(event.currentTarget, event.target as HTMLElement)) event.preventDefault();
  };
  const attrs = {
    "data-slot": "context-menu-trigger",
    "data-disabled": disabled || undefined,
    ...(disabled ? {} : { tabIndex: 0, "aria-keyshortcuts": "Shift+F10" }),
    ...props,
    onContextMenu: handler,
    onKeyDown: keyHandler,
  };
  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<React.ComponentProps<"div">>(children)) {
    const child = children.props;
    return React.cloneElement(children, {
      ...attrs,
      ...(child.tabIndex !== undefined && { tabIndex: child.tabIndex }),
      onContextMenu: (event: React.MouseEvent<HTMLDivElement>) => {
        child.onContextMenu?.(event);
        handler(event);
      },
      onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
        child.onKeyDown?.(event);
        keyHandler(event);
      },
      className: cn("context-menu-trigger", className, child.className),
    } as React.ComponentProps<"div">);
  }
  return (
    <div role="group" className={cn("context-menu-trigger", className)} {...attrs}>
      {children}
    </div>
  );
}

function ContextMenuContent(props: React.ComponentProps<typeof DropdownMenuContent>) {
  return <DropdownMenuContent data-slot="context-menu-content" {...props} />;
}

function ContextMenuLabel(props: React.ComponentProps<typeof DropdownMenuLabel>) {
  return <DropdownMenuLabel data-slot="context-menu-label" {...props} />;
}

function ContextMenuItem(props: React.ComponentProps<typeof DropdownMenuItem>) {
  return <DropdownMenuItem data-slot="context-menu-item" {...props} />;
}

function ContextMenuCheckboxItem(props: React.ComponentProps<typeof DropdownMenuCheckboxItem>) {
  return <DropdownMenuCheckboxItem data-slot="context-menu-checkbox-item" {...props} />;
}

function ContextMenuRadioItem(props: React.ComponentProps<typeof DropdownMenuRadioItem>) {
  return <DropdownMenuRadioItem data-slot="context-menu-radio-item" {...props} />;
}

function ContextMenuShortcut(props: React.ComponentProps<typeof DropdownMenuShortcut>) {
  return <DropdownMenuShortcut data-slot="context-menu-shortcut" {...props} />;
}

function ContextMenuSeparator(props: React.ComponentProps<typeof DropdownMenuSeparator>) {
  return <DropdownMenuSeparator data-slot="context-menu-separator" {...props} />;
}

function ContextMenuSub(props: React.ComponentProps<typeof DropdownMenuSub>) {
  return <DropdownMenuSub data-slot="context-menu-sub" {...props} />;
}

function ContextMenuSubTrigger(props: React.ComponentProps<typeof DropdownMenuSubTrigger>) {
  return <DropdownMenuSubTrigger data-slot="context-menu-sub-trigger" {...props} />;
}

function ContextMenuSubContent(props: React.ComponentProps<typeof DropdownMenuSubContent>) {
  return <DropdownMenuSubContent data-slot="context-menu-sub-content" {...props} />;
}

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  DropdownMenuGroup as ContextMenuGroup,
  DropdownMenuPortal as ContextMenuPortal,
  ContextMenuLabel,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  DropdownMenuRadioGroup as ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuShortcut,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
};
