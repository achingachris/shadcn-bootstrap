"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectValue,
  useSelect,
} from "@/components/ui/select";

// shadcn's combobox pattern (Popover + Command) on Bootstrap's searchable combobox:
// the same root and options as Select, an outline-button trigger, a search field,
// and an empty state. Bootstrap filters the options as you type.

function Combobox(props: React.ComponentProps<typeof Select>) {
  return <Select data-slot="combobox" {...props} />;
}

function ComboboxTrigger({
  className,
  size = "default",
  disabled,
  children,
  ...props
}: React.ComponentProps<"button"> & { size?: "sm" | "default" }) {
  const ctx = useSelect();
  return (
    <button
      type="button"
      data-slot="combobox-trigger"
      data-bs-toggle="combobox"
      role="combobox"
      aria-haspopup="listbox"
      aria-expanded={false}
      aria-controls={ctx?.contentId}
      disabled={disabled ?? ctx?.disabled}
      className={cn("btn btn-outline", size === "sm" && "btn-sm", "combobox-toggle combobox-trigger", className)}
      {...props}
    >
      {children}
      <svg className="combobox-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m7 15 5 5 5-5" />
        <path d="m7 9 5-5 5 5" />
      </svg>
    </button>
  );
}

function ComboboxContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="combobox-content" className={cn("menu select-content combobox-content", className)} {...props} />;
}

/** The search field. Props go to the <input>. */
function ComboboxInput({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <div data-slot="combobox-input-wrapper" className="combobox-search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input type="text" autoComplete="off" data-slot="combobox-input" className={cn("combobox-search-input", className)} {...props} />
    </div>
  );
}

/** Shown by Bootstrap when the search matches nothing. */
function ComboboxEmpty({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="combobox-empty" className={cn("combobox-no-results d-none", className)} {...props} />;
}

function ComboboxList({ className, ...props }: React.ComponentProps<"div">) {
  const ctx = useSelect();
  return <div data-slot="combobox-list" id={ctx?.contentId} role="listbox" className={cn("combobox-list", className)} {...props} />;
}

const ComboboxValue = SelectValue;
const ComboboxGroup = SelectGroup;
const ComboboxLabel = SelectLabel;
const ComboboxItem = SelectItem;
const ComboboxSeparator = SelectSeparator;

export {
  Combobox,
  ComboboxTrigger,
  ComboboxValue,
  ComboboxContent,
  ComboboxInput,
  ComboboxEmpty,
  ComboboxList,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxItem,
  ComboboxSeparator,
};
