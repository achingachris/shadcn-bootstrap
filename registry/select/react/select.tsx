"use client";

import * as React from "react";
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
  const current = value ?? uncontrolled;
  const contentId = React.useId();
  const root = React.useRef<HTMLDivElement | null>(null);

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
    };
    el.addEventListener("change.bs.combobox", onChange);
    return () => el.removeEventListener("change.bs.combobox", onChange);
  }, [onValueChange]);

  // The trigger shows the selected option's text, read from the rendered option.
  React.useLayoutEffect(() => {
    const item =
      current === undefined ? null : root.current?.querySelector(`.menu-item[data-bs-value="${CSS.escape(current)}"]`);
    setLabel(item?.textContent?.trim() || undefined);
  }, [current]);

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
  // Bootstrap still creates the combobox on the first click.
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
    const trigger = node.current?.closest("[data-slot=select-trigger]");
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

function SelectSeparator({ className, ...props }: React.ComponentProps<"hr">) {
  return <hr data-slot="select-separator" className={cn("menu-divider", className)} {...props} />;
}

export { useSelect, Select, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectLabel, SelectItem, SelectSeparator };
