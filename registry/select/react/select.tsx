"use client";

import * as React from "react";
import type { Combobox as BootstrapCombobox } from "bootstrap";
import { cn } from "@/lib/utils";

// Built on Bootstrap's single-select combobox: `data-bs-toggle="combobox"` on the trigger,
// a `.menu` next to it, `.menu-item[data-bs-value]` options. Bootstrap opens the list,
// handles the keyboard and fires `change.bs.combobox`; these components keep the value.

type SelectContextValue = {
  value: string | undefined;
  label: string | undefined;
  disabled?: boolean;
  contentId: string;
};

const SelectContext = React.createContext<SelectContextValue | null>(null);
const SelectGroupContext = React.createContext<string | undefined>(undefined);

/** The enclosing Select's value, label, disabled state and list id (used by Combobox). */
function useSelect() {
  return React.useContext(SelectContext);
}

const NAVIGATION_KEYS = ["ArrowDown", "ArrowUp", "Home", "End"];

/**
 * Starts Bootstrap's combobox on the trigger, so the arrow keys open the list before any click, and
 * corrects what Bootstrap 6 alpha.2 gets wrong when the options aren't direct children of .menu
 * (a SelectGroup, a ComboboxList). Both corrections do nothing once Bootstrap handles nested options.
 */
function connectCombobox(root: HTMLElement, listId: string): () => void {
  const list = document.getElementById(listId);
  const menu = list?.closest<HTMLElement>(".menu");
  const trigger = root.querySelector<HTMLElement>('[data-bs-toggle="combobox"]');
  if (!list || !menu || !trigger) return () => {};

  const controller = new AbortController();
  const { signal } = controller;
  let instance: BootstrapCombobox | undefined;

  // With a search field, Bootstrap makes the whole popup the listbox, field included. The listbox
  // is the list inside it. Bootstrap writes both attributes again on every update, so watch them.
  const nameList = () => {
    if (menu.getAttribute("role") === "listbox") menu.removeAttribute("role");
    if (trigger.getAttribute("aria-controls") !== listId) trigger.setAttribute("aria-controls", listId);
  };
  const observer = new MutationObserver(nameList);
  if (list !== menu) {
    observer.observe(menu, { attributes: true, attributeFilter: ["role"] });
    observer.observe(trigger, { attributes: true, attributeFilter: ["aria-controls"] });
  }

  // Bootstrap's menu handles these keys on document in the capture phase and only looks at direct
  // children of .menu, so focus never leaves the first option. Window's capture phase comes first.
  window.addEventListener(
    "keydown",
    (event) => {
      if (event.defaultPrevented || event.isComposing || !menu.contains(event.target as Node)) return;
      // Enter in the search field would submit the form around it.
      if (event.key === "Enter" && (event.target as Element).matches(".combobox-search-input")) event.preventDefault();
      if (!NAVIGATION_KEYS.includes(event.key)) return;
      const current = (event.target as Element).closest<HTMLElement>(".menu-item[data-bs-value]");
      if (!current) return;
      event.preventDefault();
      event.stopPropagation();
      const items = [...menu.querySelectorAll<HTMLElement>(".menu-item[data-bs-value]:not(.disabled, :disabled)")].filter(
        (item) => item.getClientRects().length > 0,
      );
      const index = items.indexOf(current);
      const next = { ArrowDown: (index + 1) % items.length, ArrowUp: index < 1 ? -1 : index - 1, Home: 0, End: -1 }[event.key];
      items.at(next ?? 0)?.focus();
    },
    { capture: true, signal },
  );

  void import("bootstrap").then(({ Combobox }) => {
    // Bootstrap needs the list next to the trigger and an element to write the label into.
    if (signal.aborted || menu.parentElement !== trigger.parentElement || !trigger.querySelector(".combobox-value")) return;
    instance = Combobox.getOrCreateInstance(trigger);
  });

  return () => {
    controller.abort();
    observer.disconnect();
    instance?.dispose();
  };
}

/** Selects the option with `value` in Bootstrap's list, when it isn't the one selected there. */
function selectOption(root: HTMLElement, value: string | undefined) {
  let changed = false;
  for (const item of root.querySelectorAll<HTMLElement>(".menu-item[data-bs-value]")) {
    const selected = item.dataset.bsValue === value;
    if (item.classList.contains("selected") === selected) continue;
    item.classList.toggle("selected", selected);
    item.setAttribute("aria-selected", String(selected));
    changed = true;
  }
  const trigger = root.querySelector('[data-bs-toggle="combobox"]');
  if (changed && trigger) void import("bootstrap").then(({ Combobox }) => Combobox.getInstance(trigger)?.update());
}

type SelectProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Submits the value with forms through a hidden input. */
  name?: string;
  disabled?: boolean;
};

function Select({ className, value, defaultValue, onValueChange, name, disabled, ref, children, ...props }: SelectProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const [label, setLabel] = React.useState<string>();
  const [, refresh] = React.useReducer((count: number) => count + 1, 0);
  const current = value ?? uncontrolled;
  const contentId = React.useId();
  const root = React.useRef<HTMLDivElement | null>(null);
  const initial = React.useRef(defaultValue);

  const setRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      root.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  // Bootstrap reports the picked option on the trigger; the event bubbles to the root.
  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    const onChange = (event: Event) => {
      const next = (event as Event & { value?: unknown }).value;
      if (typeof next !== "string") return;
      setUncontrolled(next);
      onValueChange?.(next);
      refresh(); // Bootstrap has selected it already: undo that when a controlled `value` stays the same.
    };
    el.addEventListener("change.bs.combobox", onChange);
    return () => el.removeEventListener("change.bs.combobox", onChange);
  }, [onValueChange]);

  // Resetting the form goes back to the first value. Bootstrap does it to its list in a timeout of its own, before this one.
  React.useEffect(() => {
    let timeout: number | undefined;
    const onReset = (event: Event) => {
      if (!root.current || root.current.closest("form") !== event.target) return;
      timeout = window.setTimeout(() => {
        if (event.defaultPrevented) return;
        setUncontrolled(initial.current);
        refresh();
      });
    };
    document.addEventListener("reset", onReset);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener("reset", onReset);
    };
  }, []);

  // After the trigger's own effect, which adds data-bs-toggle.
  React.useEffect(() => (root.current ? connectCombobox(root.current, contentId) : undefined), [contentId]);

  // The trigger shows the selected option's text, read from the rendered option. On every render, since
  // the options can arrive or change after the value.
  React.useLayoutEffect(() => {
    if (root.current) selectOption(root.current, current);
    const item =
      current === undefined ? null : root.current?.querySelector(`.menu-item[data-bs-value="${CSS.escape(current)}"]`);
    setLabel(item?.textContent?.trim() || undefined);
  });

  return (
    <SelectContext value={{ value: current, label, disabled, contentId }}>
      <div ref={setRef} data-slot="select" className={cn("select", className)} {...props}>
        {name ? <input type="hidden" name={name} value={current ?? ""} disabled={disabled} /> : null}
        {children}
      </div>
    </SelectContext>
  );
}

function SelectTrigger({
  className,
  size = "default",
  disabled,
  children,
  ref,
  ...props
}: React.ComponentProps<"button"> & { size?: "sm" | "default" }) {
  const ctx = useSelect();
  const node = React.useRef<HTMLButtonElement | null>(null);
  const setRef = React.useCallback(
    (el: HTMLButtonElement | null) => {
      node.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) ref.current = el;
    },
    [ref],
  );
  // data-bs-toggle="combobox" is set once mounted, not rendered: in server-rendered markup Bootstrap's
  // auto-init would write the selected option into the trigger before hydration, which then fails.
  // Select starts the combobox right after.
  React.useEffect(() => {
    node.current?.setAttribute("data-bs-toggle", "combobox");
  }, []);
  return (
    <button
      ref={setRef}
      type="button"
      data-slot="select-trigger"
      data-size={size}
      role="combobox"
      aria-haspopup="listbox"
      aria-expanded={false}
      aria-controls={ctx?.contentId}
      disabled={disabled ?? ctx?.disabled}
      className={cn("form-control combobox-toggle select-trigger", size === "sm" && "form-control-sm", className)}
      {...props}
    >
      {children}
      <svg className="combobox-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
}

// Bootstrap reads data-bs-* values through decodeURIComponent and JSON.parse, so "10" would arrive
// as a number (which it rejects as a placeholder). An encoded JSON string always reads back as text.
const asBootstrapString = (text: string) => JSON.stringify(encodeURIComponent(text));

/** Bootstrap rewrites this element's text on selection, so it renders plain text only. */
function SelectValue({
  className,
  placeholder,
  children,
  ref,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { placeholder?: string; children?: string }) {
  const ctx = useSelect();
  const text = children ?? ctx?.label;
  const node = React.useRef<HTMLSpanElement | null>(null);
  const setRef = React.useCallback(
    (el: HTMLSpanElement | null) => {
      node.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) ref.current = el;
    },
    [ref],
  );
  // With no option selected, Bootstrap writes its own placeholder option into this element: give it
  // this one, or it empties the trigger.
  React.useEffect(() => {
    const trigger = node.current?.closest("[role=combobox]");
    if (placeholder) trigger?.setAttribute("data-bs-placeholder", asBootstrapString(placeholder));
    else trigger?.removeAttribute("data-bs-placeholder");
  }, [placeholder]);
  // Bootstrap writes the selected item's text into this element on init and on every selection:
  // put the children's text back.
  React.useEffect(() => {
    const el = node.current;
    if (!el || children == null) return;
    const keep = () => {
      if (el.textContent !== children) el.textContent = children;
      if (el.classList.contains("combobox-placeholder")) el.classList.remove("combobox-placeholder");
    };
    keep();
    const observer = new MutationObserver(keep);
    observer.observe(el, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [children]);
  return (
    <span ref={setRef} data-slot="select-value" className={cn("combobox-value", !text && "combobox-placeholder", className)} {...props}>
      {text ?? placeholder}
    </span>
  );
}

function SelectContent({ className, ...props }: React.ComponentProps<"div">) {
  const ctx = useSelect();
  return <div data-slot="select-content" id={ctx?.contentId} role="listbox" className={cn("menu select-content", className)} {...props} />;
}

function SelectGroup({ className, ...props }: React.ComponentProps<"div">) {
  const id = React.useId();
  return (
    <SelectGroupContext value={id}>
      <div data-slot="select-group" role="group" aria-labelledby={id} className={cn("select-group", className)} {...props} />
    </SelectGroupContext>
  );
}

function SelectLabel({ className, ...props }: React.ComponentProps<"div">) {
  const id = React.useContext(SelectGroupContext);
  return <div data-slot="select-label" id={id} className={cn("menu-header", className)} {...props} />;
}

function SelectItem({ className, value, children, ...props }: React.ComponentProps<"button"> & { value: string }) {
  const ctx = useSelect();
  const selected = ctx?.value === value;
  return (
    <button
      type="button"
      data-slot="select-item"
      role="option"
      aria-selected={selected}
      data-bs-value={value}
      className={cn("menu-item", selected && "selected", className)}
      {...props}
    >
      {children}
      <svg className="menu-item-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </button>
  );
}

// A listbox holds only options and groups, so the line is decoration to assistive technology.
function SelectSeparator({ className, ...props }: React.ComponentProps<"hr">) {
  return <hr data-slot="select-separator" role="presentation" className={cn("menu-divider", className)} {...props} />;
}

export { useSelect, Select, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectLabel, SelectItem, SelectSeparator };
