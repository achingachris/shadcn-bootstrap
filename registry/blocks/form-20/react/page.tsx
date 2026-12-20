"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { DatePickerTrigger } from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

function iso(date: Date) {
  return date.toISOString().slice(0, 10);
}

function startOfWeek(date: Date) {
  const next = new Date(date);
  const day = next.getDay();
  next.setDate(next.getDate() - day);
  next.setHours(12, 0, 0, 0);
  return next;
}

function ranges() {
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const weekStart = startOfWeek(today);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1, 12);
  const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0, 12);
  const last7 = new Date(today);
  last7.setDate(today.getDate() - 6);
  return [
    { id: "7d", label: "Last 7 days", from: iso(last7), to: iso(today) },
    { id: "week", label: "This week", from: iso(weekStart), to: iso(weekEnd) },
    { id: "month", label: "This month", from: iso(monthStart), to: iso(monthEnd) },
  ];
}

export default function Page() {
  const quick = ranges();
  const [range, setRange] = useState(quick[0]);
  const [active, setActive] = useState(quick[0].id);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;
    const onChange = (event: Event) => {
      const dates = (event as Event & { dates?: string[] }).dates;
      if (dates && dates.length >= 2) {
        setRange({ id: "custom", label: "Custom", from: dates[0], to: dates[dates.length - 1] });
        setActive("custom");
      }
    };
    el.addEventListener("change.bs.datepicker", onChange);
    return () => el.removeEventListener("change.bs.datepicker", onChange);
  }, [range.from, range.to]);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "32rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Report range
        </h1>
        <p className="fg-3 mb-0">Two months in the popup, plus quick ranges.</p>
      </header>

      <div className="d-flex flex-wrap gap-2">
        {quick.map((item) => (
          <Button
            key={item.id}
            type="button"
            size="sm"
            variant={active === item.id ? "default" : "outline"}
            onClick={() => {
              setRange(item);
              setActive(item.id);
            }}
          >
            {item.label}
          </Button>
        ))}
      </div>

      <Field>
        <FieldLabel id="range-label">Date range</FieldLabel>
        {/* Labeled by the label and its own text, so it reads "Date range" and then the dates. */}
        <DatePickerTrigger
          id="range-trigger"
          aria-labelledby="range-label range-trigger"
          key={`${range.from}-${range.to}`}
          ref={triggerRef}
          mode="range"
          numberOfMonths={2}
          defaultSelected={[range.from, range.to]}
          placeholder="Pick a range"
          className="w-100 justify-content-start"
        />
      </Field>

      <p className="small fg-3 mb-0" role="status">
        {range.from} to {range.to}
      </p>
    </main>
  );
}
