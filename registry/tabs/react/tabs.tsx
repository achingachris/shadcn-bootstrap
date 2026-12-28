"use client";

import * as React from "react";
import type { Tab as BootstrapTab } from "bootstrap";
import { cn } from "@/lib/utils";

// Bootstrap's tab plugin switches panes on click (data-bs-toggle="tab" + data-bs-target). Its arrow,
// Home and End keys are bound per Tab instance, so each trigger creates its instance on mount;
// these components wire the ids and keep the value. With `value` set, React alone moves `.active`:
// Bootstrap's switch is canceled and `onValueChange` reports the request.

type TabsContextValue = { baseId: string; value: string | undefined; orientation: "horizontal" | "vertical" };

const TabsContext = React.createContext<TabsContextValue | null>(null);

// Values become part of element ids that Bootstrap looks up with querySelector.
const idPart = (value: string) => value.replace(/[^\w-]/g, "_");

type TabsProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
};

function Tabs({ className, value, defaultValue, onValueChange, orientation = "horizontal", ref, ...props }: TabsProps) {
  const baseId = `tabs-${idPart(React.useId())}`;
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const root = React.useRef<HTMLDivElement | null>(null);

  const setRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      root.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  const controlled = value !== undefined;
  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ownValue = (event: Event) => {
      const trigger = event.target as HTMLElement;
      const next = trigger.dataset.value;
      return trigger.closest("[data-slot=tabs]") === el ? next : undefined;
    };
    // Controlled: cancel Bootstrap's switch and let `value` decide, so a parent that rejects a
    // change never leaves Bootstrap's `.active` out of step with the prop. Arrow keys still move focus.
    const onShow = (event: Event) => {
      const next = ownValue(event);
      if (next === undefined) return;
      event.preventDefault();
      if (next !== value) onValueChange?.(next);
    };
    const onShown = (event: Event) => {
      const next = ownValue(event);
      if (next === undefined) return;
      setUncontrolled(next);
      onValueChange?.(next);
    };
    const [type, listener] = controlled ? ["show.bs.tab", onShow] : ["shown.bs.tab", onShown];
    el.addEventListener(type, listener);
    return () => el.removeEventListener(type, listener);
  }, [controlled, value, onValueChange]);

  return (
    <TabsContext value={{ baseId, value: value ?? uncontrolled, orientation }}>
      <div
        ref={setRef}
        data-slot="tabs"
        data-orientation={orientation}
        className={cn("tabs", orientation === "vertical" && "tabs-vertical", className)}
        {...props}
      />
    </TabsContext>
  );
}

// Bootstrap's ArrowRight is always the next tab, which is the one on the left in a right-to-left list.
// Hand it the other arrow there. On the way down, before Bootstrap's listener on the tab itself.
function swapArrows(event: React.KeyboardEvent<HTMLElement>) {
  const { key, target, currentTarget: list, nativeEvent } = event;
  if ((key !== "ArrowLeft" && key !== "ArrowRight") || !nativeEvent.isTrusted || event.defaultPrevented) return;
  if (event.altKey || event.ctrlKey || event.metaKey || !(target as Element).matches("[data-bs-toggle=tab]")) return;
  if (list.getAttribute("aria-orientation") === "vertical" || getComputedStyle(list).direction !== "rtl") return;
  event.preventDefault();
  event.stopPropagation();
  target.dispatchEvent(new KeyboardEvent("keydown", { key: key === "ArrowLeft" ? "ArrowRight" : "ArrowLeft", cancelable: true }));
}

function TabsList({ className, variant = "default", onKeyDownCapture, ...props }: React.ComponentProps<"div"> & { variant?: "default" | "line" }) {
  const ctx = React.useContext(TabsContext);
  return (
    <div
      data-slot="tabs-list"
      data-variant={variant}
      role="tablist"
      aria-orientation={ctx?.orientation}
      className={cn("nav tabs-list", variant === "line" && "tabs-list-line", className)}
      onKeyDownCapture={(event) => {
        onKeyDownCapture?.(event);
        swapArrows(event);
      }}
      {...props}
    />
  );
}

function TabsTrigger({ className, value, ref, ...props }: React.ComponentProps<"button"> & { value: string }) {
  const ctx = React.useContext(TabsContext);
  const base = `${ctx?.baseId ?? "tabs"}-${idPart(value)}`;
  const active = ctx?.value === value;
  const trigger = React.useRef<HTMLButtonElement | null>(null);

  // Bootstrap only creates Tab instances on click (or for active tabs at page load), and the
  // keyboard handler lives on the instance. Its JS is ESM and reads `document`: load it after mount.
  React.useEffect(() => {
    let instance: BootstrapTab | undefined;
    let canceled = false;
    import("bootstrap").then(({ Tab }) => {
      if (canceled || !trigger.current) return;
      instance = Tab.getOrCreateInstance(trigger.current);
    });
    return () => {
      canceled = true;
      instance?.dispose();
    };
  }, []);

  return (
    <button
      ref={(node) => {
        trigger.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      type="button"
      data-slot="tabs-trigger"
      data-value={value}
      id={`${base}-trigger`}
      data-bs-toggle="tab"
      data-bs-target={`#${base}-content`}
      role="tab"
      aria-controls={`${base}-content`}
      aria-selected={active}
      tabIndex={active ? undefined : -1}
      className={cn("nav-link", active && "active", className)}
      {...props}
    />
  );
}

function TabsContent({ className, value, ...props }: React.ComponentProps<"div"> & { value: string }) {
  const ctx = React.useContext(TabsContext);
  const base = `${ctx?.baseId ?? "tabs"}-${idPart(value)}`;
  return (
    <div
      data-slot="tabs-content"
      data-value={value}
      id={`${base}-content`}
      role="tabpanel"
      aria-labelledby={`${base}-trigger`}
      tabIndex={0}
      className={cn("tab-pane", ctx?.value === value && "active", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
