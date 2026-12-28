"use client";

import { useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

const days = [
  { id: "d1", label: "Mon 9", available: ["09:00", "09:30", "11:00", "14:00"] },
  { id: "d2", label: "Tue 10", available: ["10:00", "10:30", "15:00"] },
  { id: "d3", label: "Wed 11", available: ["09:00", "13:00", "13:30", "16:00"] },
  { id: "d4", label: "Thu 12", available: ["11:00", "11:30"] },
  { id: "d5", label: "Fri 13", available: ["09:30", "10:00", "14:30", "15:00"] },
];

export default function Page() {
  const [dayId, setDayId] = useState(days[0].id);
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const day = useMemo(() => days.find((item) => item.id === dayId) ?? days[0], [dayId]);
  const dayIndex = days.findIndex((item) => item.id === dayId);

  const confirm = (event: React.FormEvent) => {
    event.preventDefault();
    if (!slot || !name.trim() || !email.trim()) return;
    setConfirmed(true);
  };

  if (confirmed && slot) {
    return (
      <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "32rem" }}>
        <div
          className="p-5 d-flex flex-column gap-3 text-center"
          style={{ background: "var(--foreground)", color: "var(--background)", borderRadius: "var(--radius)" }}
        >
          <div className="mx-auto d-flex align-items-center justify-content-center border rounded-circle" style={{ width: "2.5rem", height: "2.5rem", borderColor: "currentColor" }}>
            <Check size={16} aria-hidden="true" />
          </div>
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.04em", color: "inherit" }}>
            Booking confirmed
          </h1>
          <p className="small mb-0" style={{ color: "inherit", opacity: 0.85 }}>
            {name}, you are set for {day.label} at {slot}. A calendar invite will go to {email}.
          </p>
          <Button
            type="button"
            size="sm"
            className="align-self-center"
            onClick={() => {
              setConfirmed(false);
              setSlot(null);
            }}
            style={
              {
                "--bs-btn-color": "var(--foreground)",
                "--bs-btn-bg": "var(--background)",
                "--bs-btn-border-color": "var(--background)",
                "--bs-btn-hover-color": "var(--foreground)",
                "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 90%, transparent)",
                "--bs-btn-hover-border-color": "var(--background)",
              } as React.CSSProperties
            }
          >
            Book another time
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "64rem" }}>
      <header>
        <p className="fg-3 small mb-1">Design systems · 30 min</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Book a call
        </h1>
      </header>

      <Row className="g-4">
        <Col lg={5} className="d-flex flex-column gap-3">
          <div className="d-flex align-items-center justify-content-between">
            <h2 className="h6 mb-0">March 2026</h2>
            <div className="d-flex gap-1">
              <Button
                type="button"
                size="icon-sm"
                variant="outline"
                disabled={dayIndex === 0}
                onClick={() => {
                  setDayId(days[dayIndex - 1].id);
                  setSlot(null);
                }}
                aria-label="Previous day"
              >
                <ChevronLeft size={14} aria-hidden="true" />
              </Button>
              <Button
                type="button"
                size="icon-sm"
                variant="outline"
                disabled={dayIndex === days.length - 1}
                onClick={() => {
                  setDayId(days[dayIndex + 1].id);
                  setSlot(null);
                }}
                aria-label="Next day"
              >
                <ChevronRight size={14} aria-hidden="true" />
              </Button>
            </div>
          </div>
          <div className="d-grid gap-2" style={{ gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}>
            {days.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setDayId(item.id);
                  setSlot(null);
                }}
                className={`border p-2 text-center small ${item.id === day.id ? "bg-1 fw-medium" : "bg-transparent"}`}
                style={{ borderRadius: "var(--radius)", cursor: "pointer" }}
                aria-pressed={item.id === day.id}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div>
            <p className="small fw-medium mb-2">Available times</p>
            <div className="d-flex flex-wrap gap-2">
              {day.available.map((time) => (
                <Button
                  key={time}
                  type="button"
                  size="sm"
                  variant={slot === time ? "secondary" : "outline"}
                  aria-pressed={slot === time}
                  onClick={() => setSlot(time)}
                >
                  {time}
                </Button>
              ))}
            </div>
          </div>
        </Col>

        <Col lg={7}>
          <form
            onSubmit={confirm}
            className="border p-4 d-flex flex-column gap-4 h-100"
            style={{ borderRadius: "var(--radius)" }}
          >
            <div className="d-flex align-items-center justify-content-between gap-2">
              <h2 className="h6 mb-0">Your details</h2>
              <Badge variant="outline">{slot ? `${day.label} · ${slot}` : "Pick a slot"}</Badge>
            </div>
            <Field>
              <FieldLabel htmlFor="booking-name">Name</FieldLabel>
              <Input id="booking-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </Field>
            <Field>
              <FieldLabel htmlFor="booking-email">Email</FieldLabel>
              <Input
                id="booking-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </Field>
            <Button type="submit" disabled={!slot || !name.trim() || !email.trim()}>
              Confirm booking
            </Button>
          </form>
        </Col>
      </Row>
    </main>
  );
}
