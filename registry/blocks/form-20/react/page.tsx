"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { DatePickerTrigger } from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

function iso(date: Date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((part) => String(part).padStart(2, "0")).join("-");
}

/** A day counted from today, or from the first of this month. */
function day(offset: number, from: "today" | "month" = "today") {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), (from === "month" ? 1 : now.getDate()) + offset);
}

const quick = [
  { id: "7d", label: "Last 7 days", dates: () => [day(-6), day(0)] },
  { id: "week", label: "This week", dates: () => [day(-day(0).getDay()), day(6 - day(0).getDay())] },
  {
    id: "month",
    label: "This month",
    dates: () => [day(0, "month"), new Date(day(0).getFullYear(), day(0).getMonth() + 1, 0)],
  },
];

export default function Page() {
  const [range, setRange] = useState<string[]>([]);
  const [active, setActive] = useState("7d");
  const [from, to] = range;
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Today depends on the visitor's time zone, so it's set in the browser, not on the server.
  useEffect(() => setRange(quick[0].dates().map(iso)), []);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;
    const onChange = (event: Event) => {
      const dates = (event as Event & { dates?: string[] }).dates;
      if (dates && dates.length >= 2) {
        setRange([dates[0], dates[dates.length - 1]]);
        setActive("custom");
      }
    };
    el.addEventListener("change.bs.datepicker", onChange);
    return () => el.removeEventListener("change.bs.datepicker", onChange);
  }, [from, to]);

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
            aria-pressed={active === item.id}
            onClick={() => {
              setRange(item.dates().map(iso));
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
          key={`${from}-${to}`}
          ref={triggerRef}
          mode="range"
          numberOfMonths={2}
          defaultSelected={range}
          placeholder="Pick a range"
          className="w-100 justify-content-start"
        />
      </Field>

      <p className="small fg-3 mb-0" role="status">
        {range.join(" to ")}
      </p>
    </main>
  );
}
