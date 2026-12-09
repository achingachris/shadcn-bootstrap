"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

const hours = Array.from({ length: 18 }, (_, index) => 8 + Math.floor(index / 2));
const minutes = Array.from({ length: 18 }, (_, index) => (index % 2 === 0 ? 0 : 30));

function format(hour: number, minute: number, twelve: boolean) {
  if (!twelve) return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  const suffix = hour >= 12 ? "PM" : "AM";
  const h = hour % 12 || 12;
  return `${h}:${String(minute).padStart(2, "0")} ${suffix}`;
}

export default function Page() {
  const [twelve, setTwelve] = useState(true);
  const [selected, setSelected] = useState("10:00");

  const slots = useMemo(
    () =>
      hours.map((hour, index) => {
        const minute = minutes[index];
        const value = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
        return { value, label: format(hour, minute, twelve) };
      }),
    [twelve],
  );

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
            Meeting time
          </h1>
          <p className="fg-3 mb-0">Pick a half-hour slot.</p>
        </div>
        <Field orientation="horizontal" className="align-items-center gap-2 mb-0">
          <FieldLabel htmlFor="hour-format" className="mb-0 small">
            24h
          </FieldLabel>
          <Switch id="hour-format" checked={!twelve} onCheckedChange={(checked) => setTwelve(!checked)} />
        </Field>
      </header>

      <div className="d-grid gap-2" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }} role="listbox" aria-label="Available times">
        {slots.map((slot) => (
          <Button
            key={slot.value}
            type="button"
            size="sm"
            variant={selected === slot.value ? "default" : "outline"}
            role="option"
            aria-selected={selected === slot.value}
            onClick={() => setSelected(slot.value)}
          >
            {slot.label}
          </Button>
        ))}
      </div>

      <p className="small mb-0" role="status">
        Selected: <span className="fw-medium">{slots.find((s) => s.value === selected)?.label}</span>
      </p>
    </main>
  );
}
