"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// shadcn's Date Picker is Popover + Calendar. Here Bootstrap's Datepicker plugin owns the
// popup (`data-bs-toggle="datepicker"`); these components only style the trigger.
//
// Differences from shadcn:
// - No Popover wrapper: Bootstrap appends `[data-vc="calendar"]` to the document.
// - `mode="range"` maps to `data-bs-selection-mode="multiple-ranged"`.
// - Prefill with ISO strings via `defaultSelected` / `data-bs-selected-dates`.
// - Listen for `change.bs.datepicker` instead of an `onSelect` prop.
// - Calendar chrome is restyled by the `calendar` CSS dependency.

// Children passed from a Server Component can arrive as a lazy reference instead of an element
// (Next.js does this in development). asChild unwraps it before merging props into it.
function resolveChild(child: React.ReactNode): React.ReactNode {
  const lazy = child as { $$typeof?: symbol; _payload?: PromiseLike<React.ReactNode> } | null;
  return lazy?.$$typeof === Symbol.for("react.lazy") && typeof lazy._payload?.then === "function"
    ? React.use(lazy._payload)
    : child;
}

export type DatePickerMode = "single" | "multiple" | "range";

const selectionMode = (mode: DatePickerMode) =>
  mode === "range" ? "multiple-ranged" : mode === "multiple" ? "multiple" : "single";

const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 2v4" />
    <path d="M16 2v4" />
    <rect width="18" height="18" x="3" y="4" rx="2" />
    <path d="M3 10h18" />
  </svg>
);

type DatePickerShared = {
  mode?: DatePickerMode;
  /** Preselected ISO dates (`YYYY-MM-DD`). */
  defaultSelected?: string[];
  dateMin?: string;
  dateMax?: string;
  firstWeekday?: number;
  locale?: string;
  /** Months shown side by side in the popup. */
  numberOfMonths?: number;
};

type DatePickerProps = Omit<React.ComponentProps<"input">, "type" | "defaultValue"> &
  DatePickerShared & {
    defaultValue?: string;
  };

function datePickerAttrs({
  mode = "single",
  defaultSelected,
  dateMin,
  dateMax,
  firstWeekday,
  locale,
  numberOfMonths = 1,
}: DatePickerShared) {
  return {
    "data-bs-toggle": "datepicker" as const,
    "data-bs-selection-mode": mode === "single" ? undefined : selectionMode(mode),
    "data-bs-selected-dates": defaultSelected?.length ? JSON.stringify(defaultSelected) : undefined,
    "data-bs-date-min": dateMin,
    "data-bs-date-max": dateMax,
    "data-bs-first-weekday": firstWeekday !== undefined ? String(firstWeekday) : undefined,
    "data-bs-locale": locale,
    "data-bs-display-months-count": numberOfMonths > 1 ? String(numberOfMonths) : undefined,
  };
}

/**
 * Bootstrap puts the calendar at the end of <body>, out of React's reach. Without this it would stay
 * there, even open, once the field is gone. The element is still in the page when Strict Mode runs effects twice.
 */
function useRemoveCalendar(field: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const el = field.current;
    return () => {
      if (el) void import("bootstrap").then(({ Datepicker }) => !el.isConnected && Datepicker.getInstance(el)?.dispose());
    };
  }, [field]);
}

function formatSelected(dates: string[] | undefined, placeholder: string) {
  if (!dates?.length) return placeholder;
  if (dates.length === 1) return dates[0];
  return dates.join(" - ");
}

/** Text input trigger. Opens the datepicker popup on focus. */
function DatePicker({
  className,
  mode = "single",
  defaultSelected,
  dateMin,
  dateMax,
  firstWeekday,
  locale,
  numberOfMonths = 1,
  defaultValue,
  placeholder = "Pick a date",
  autoComplete = "off",
  ref,
  ...props
}: DatePickerProps) {
  const inner = React.useRef<HTMLInputElement>(null);
  React.useImperativeHandle(ref, () => inner.current as HTMLInputElement);
  useRemoveCalendar(inner);
  return (
    <input
      ref={inner}
      type="text"
      data-slot="date-picker"
      // Bootstrap sets aria-expanded on the field, which a plain text field doesn't support.
      role="combobox"
      aria-haspopup="dialog"
      aria-expanded={false}
      placeholder={placeholder}
      autoComplete={autoComplete}
      defaultValue={defaultValue ?? (defaultSelected?.length === 1 ? defaultSelected[0] : undefined)}
      className={cn("form-control date-picker", className)}
      {...datePickerAttrs({ mode, defaultSelected, dateMin, dateMax, firstWeekday, locale, numberOfMonths })}
      {...props}
    />
  );
}

type DatePickerTriggerProps = Omit<React.ComponentProps<"button">, "type"> &
  DatePickerShared & {
    /** Placeholder when nothing is selected. */
    placeholder?: string;
    /** Render the single child as the trigger instead of the outline button. */
    asChild?: boolean;
  };

/**
 * Outline button trigger with a calendar icon and `[data-bs-datepicker-display]` label.
 * Prefer this for range / multiple selection (read-only display).
 */
function DatePickerTrigger({
  className,
  mode = "single",
  defaultSelected,
  dateMin,
  dateMax,
  firstWeekday,
  locale,
  numberOfMonths = 1,
  placeholder = "Pick a date",
  asChild = false,
  children,
  ref,
  ...props
}: DatePickerTriggerProps) {
  const inner = React.useRef<HTMLButtonElement>(null);
  React.useImperativeHandle(ref, () => inner.current as HTMLButtonElement);
  useRemoveCalendar(inner);
  // Bootstrap only rewrites the display's text after a pick, so track emptiness from its change event.
  const [empty, setEmpty] = React.useState(!defaultSelected?.length);
  // Reset it when defaultSelected changes. Compare contents, so an inline array doesn't reset it on every render.
  const selectedKey = defaultSelected?.join(",") ?? "";
  const [syncedKey, setSyncedKey] = React.useState(selectedKey);
  if (syncedKey !== selectedKey) {
    setSyncedKey(selectedKey);
    setEmpty(!defaultSelected?.length);
  }
  React.useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const onChange = (event: Event) => setEmpty(!(event as Event & { dates?: string[] }).dates?.length);
    el.addEventListener("change.bs.datepicker", onChange);
    return () => el.removeEventListener("change.bs.datepicker", onChange);
  }, []);
  const label = formatSelected(defaultSelected, placeholder);

  if (asChild) children = resolveChild(children);
  if (asChild && React.isValidElement<{ className?: string; ref?: React.Ref<HTMLButtonElement> }>(children)) {
    const childRef = children.props.ref;
    return React.cloneElement(children, {
      ...props,
      ...datePickerAttrs({ mode, defaultSelected, dateMin, dateMax, firstWeekday, locale, numberOfMonths }),
      className: cn(children.props.className, className),
      "aria-haspopup": "dialog",
      "data-slot": "date-picker-trigger",
      ref: (node: HTMLButtonElement | null) => {
        inner.current = node;
        if (typeof childRef === "function") childRef(node);
        else if (childRef) childRef.current = node;
      },
    } as React.Attributes);
  }

  return (
    <button
      ref={inner}
      type="button"
      aria-haspopup="dialog"
      data-slot="date-picker-trigger"
      className={cn("btn btn-outline date-picker-trigger", className)}
      {...datePickerAttrs({ mode, defaultSelected, dateMin, dateMax, firstWeekday, locale, numberOfMonths })}
      {...props}
    >
      <CalendarIcon />
      <span data-bs-datepicker-display data-empty={empty ? "true" : undefined}>
        {label}
      </span>
    </button>
  );
}

export { DatePicker, DatePickerTrigger };
