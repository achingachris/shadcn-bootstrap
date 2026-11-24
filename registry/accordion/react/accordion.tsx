"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Single = {
  type: "single";
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Accepted for shadcn compatibility: native <details> items can always be closed again. */
  collapsible?: boolean;
};
type Multiple = {
  type: "multiple";
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
};

type AccordionContextValue = (Single | Multiple) & { name: string };

const AccordionContext = React.createContext<AccordionContextValue | null>(null);
const AccordionItemContext = React.createContext<{ disabled?: boolean }>({});

type AccordionProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & (Single | Multiple);

/**
 * Items are native <details>: the browser opens and closes them. type="single" gives every item the
 * same `name`, which makes them exclusive (one open at a time).
 */
function Accordion({ className, type, value, defaultValue, onValueChange, ...rest }: AccordionProps) {
  const { collapsible: _collapsible, ...props } = rest as typeof rest & { collapsible?: boolean };
  const name = React.useId();
  const ctx = { type, name, value, defaultValue, onValueChange } as AccordionContextValue;
  return (
    <AccordionContext value={ctx}>
      <div data-slot="accordion" className={cn("accordion", className)} {...props} />
    </AccordionContext>
  );
}

type AccordionItemProps = Omit<React.ComponentProps<"details">, "open"> & {
  value: string;
  disabled?: boolean;
};

function AccordionItem({ className, value, disabled, onToggle, ...props }: AccordionItemProps) {
  const ctx = React.useContext(AccordionContext);
  const has = (v: string | string[] | undefined) => (Array.isArray(v) ? v.includes(value) : v === value);
  // Controlled: follow `value`. Uncontrolled: `open` stays at its first value, so React never touches it again.
  const open = ctx?.value !== undefined ? has(ctx.value) : has(ctx?.defaultValue);

  return (
    <AccordionItemContext value={{ disabled }}>
      <details
        data-slot="accordion-item"
        className={cn("accordion-item", className)}
        name={ctx?.type === "single" ? ctx.name : undefined}
        open={open}
        onToggle={(event) => {
          onToggle?.(event);
          if (!ctx?.onValueChange) return;
          const isOpen = event.currentTarget.open;
          if (ctx.type === "multiple") {
            const current = ctx.value ?? [];
            ctx.onValueChange(isOpen ? [...current.filter((v) => v !== value), value] : current.filter((v) => v !== value));
          } else if (isOpen) {
            ctx.onValueChange(value);
          } else if (ctx.value === value) {
            ctx.onValueChange("");
          }
        }}
        {...props}
      />
    </AccordionItemContext>
  );
}

function AccordionTrigger({ className, children, ...props }: React.ComponentProps<"summary">) {
  const { disabled } = React.useContext(AccordionItemContext);
  return (
    <summary
      data-slot="accordion-trigger"
      className={cn("accordion-header", className)}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      {...props}
    >
      {children}
      <svg
        className="accordion-icon"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </summary>
  );
}

function AccordionContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="accordion-content" className={cn("accordion-body", className)} {...props} />;
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
