"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

function iso(date: Date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((part) => String(part).padStart(2, "0")).join("-");
}

function addDays(days: number) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return iso(date);
}

const presets = [
  { id: "today", label: "Today", value: () => addDays(0) },
  { id: "tomorrow", label: "Tomorrow", value: () => addDays(1) },
  { id: "next-week", label: "In a week", value: () => addDays(7) },
  { id: "next-month", label: "In 30 days", value: () => addDays(30) },
];

export default function Page() {
  const [selected, setSelected] = useState("");
  const [activePreset, setActivePreset] = useState("today");

  // Today depends on the visitor's time zone, so it's set in the browser, not on the server.
  useEffect(() => setSelected(addDays(0)), []);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Pick a date
        </h1>
        <p className="fg-3 mb-0">Presets fill the field; open the picker for any day.</p>
      </header>

      <div className="d-flex flex-wrap gap-2">
        {presets.map((preset) => (
          <Button
            key={preset.id}
            type="button"
            size="sm"
            variant={activePreset === preset.id ? "default" : "outline"}
            aria-pressed={activePreset === preset.id}
            onClick={() => {
              setSelected(preset.value());
              setActivePreset(preset.id);
            }}
          >
            {preset.label}
          </Button>
        ))}
      </div>

      <Field>
        <FieldLabel htmlFor="due-date">Due date</FieldLabel>
        <DatePicker
          id="due-date"
          key={selected}
          defaultValue={selected}
          defaultSelected={selected ? [selected] : undefined}
          onChange={(event) => {
            setSelected(event.target.value);
            setActivePreset("");
          }}
        />
      </Field>

      <p className="small fg-3 mb-0" role="status">
        Selected: <span className="fw-medium">{selected}</span>
      </p>
    </main>
  );
}
