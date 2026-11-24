"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// Bootstrap's tab plugin switches panes (data-bs-toggle="tab" + data-bs-target) and
// handles the arrow keys; these components wire the ids and keep the value.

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

  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    const onShown = (event: Event) => {
      const trigger = event.target as HTMLElement;
      const next = trigger.dataset.value;
      if (trigger.closest("[data-slot=tabs]") !== el || next === undefined) return;
      setUncontrolled(next);
      onValueChange?.(next);
    };
    el.addEventListener("shown.bs.tab", onShown);
    return () => el.removeEventListener("shown.bs.tab", onShown);
  }, [onValueChange]);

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

function TabsList({ className, variant = "default", ...props }: React.ComponentProps<"div"> & { variant?: "default" | "line" }) {
  const ctx = React.useContext(TabsContext);
  return (
    <div
      data-slot="tabs-list"
      data-variant={variant}
      role="tablist"
      aria-orientation={ctx?.orientation}
      className={cn("nav tabs-list", variant === "line" && "tabs-list-line", className)}
      {...props}
    />
  );
}

function TabsTrigger({ className, value, ...props }: React.ComponentProps<"button"> & { value: string }) {
  const ctx = React.useContext(TabsContext);
  const base = `${ctx?.baseId ?? "tabs"}-${idPart(value)}`;
  const active = ctx?.value === value;
  return (
    <button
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
