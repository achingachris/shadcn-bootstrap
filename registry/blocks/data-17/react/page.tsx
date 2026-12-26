"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type ViewMode = "Month" | "Week" | "Day" | "Agenda";

const events = [
  { day: 4, time: "09:30", title: "Design critique", tag: "Design" },
  { day: 6, time: "14:00", title: "v2.18 deploy window", tag: "Release" },
  { day: 11, time: "10:00", title: "Enterprise QBR: Northwind", tag: "Customer" },
  { day: 14, time: "15:30", title: "Architecture review", tag: "Engineering" },
  { day: 18, time: "11:00", title: "Security tabletop drill", tag: "Security" },
  { day: 22, time: "13:00", title: "Sprint 15 planning", tag: "Planning" },
];

// May 2026 starts on a Friday, the fifth column.
const firstColumn = 5;
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Page() {
  const [view, setView] = useState<ViewMode>("Month");
  const [selectedDay, setSelectedDay] = useState(6);

  const dayEvents = events.filter((e) => e.day === selectedDay);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "74rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">May 2026</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Calendar
          </h1>
        </div>
        <div className="d-inline-flex border p-1 gap-1" style={{ borderRadius: "var(--radius)" }} role="group" aria-label="Calendar view">
          {(["Month", "Week", "Day", "Agenda"] as ViewMode[]).map((mode) => (
            <Button key={mode} type="button" size="sm" variant={view === mode ? "default" : "ghost"} aria-pressed={view === mode} onClick={() => setView(mode)}>
              {mode}
            </Button>
          ))}
        </div>
      </header>

      {view === "Month" ? (
        <div className="border overflow-x-auto" style={{ borderRadius: "var(--radius)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(6.5rem, 1fr))" }}>
            {weekdays.map((d) => (
              <div key={d} className="px-3 py-2 border-bottom bg-1 fg-3 small fw-medium">
                {d}
              </div>
            ))}
            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
              const items = events.filter((e) => e.day === day);
              const active = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedDay(day)}
                  className={`text-start border-0 border-bottom border-end p-2 d-flex flex-column gap-1 ${active ? "bg-1" : "bg-body"}`}
                  style={{ minHeight: "5.25rem", cursor: "pointer", gridColumnStart: day === 1 ? firstColumn : undefined }}
                >
                  <span className={`small font-monospace ${active ? "fw-bold" : "fg-3"}`}>{day}</span>
                  {items.map((ev) => (
                    <span key={ev.title} className="px-2 py-1 bg-1 border small text-truncate w-100" style={{ borderRadius: "var(--radius)", fontSize: "0.75rem" }}>
                      {ev.time} {ev.title}
                    </span>
                  ))}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {view === "Week" ? (
        <div className="border overflow-x-auto" style={{ borderRadius: "var(--radius)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(7rem, 1fr))" }}>
            {[4, 5, 6, 7, 8, 9, 10].map((day, idx) => (
              <div key={day} className="p-3 border-end" style={{ minHeight: "14rem" }}>
                <p className="small fg-3 mb-2">
                  {weekdays[idx]} <strong className="fg-body font-monospace">{day}</strong>
                </p>
                <div className="d-flex flex-column gap-2">
                  {events
                    .filter((e) => e.day === day)
                    .map((ev) => (
                      <div key={ev.title} className="border p-2 bg-1 small" style={{ borderRadius: "var(--radius)" }}>
                        <span className="font-monospace fg-3 d-block" style={{ fontSize: "0.75rem" }}>
                          {ev.time}
                        </span>
                        <span className="fw-medium">{ev.title}</span>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {view === "Day" ? (
        <section className="border p-4 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
          <h2 className="h5 mb-0">May {selectedDay}, 2026</h2>
          {dayEvents.length === 0 ? (
            <p className="fg-3 small mb-0">No events scheduled on May {selectedDay}. Select another day in Month view.</p>
          ) : (
            dayEvents.map((ev) => (
              <div key={ev.title} className="border-top pt-3 d-flex align-items-center justify-content-between">
                <div>
                  <span className="font-monospace small fg-3 me-3">{ev.time}</span>
                  <span className="fw-medium">{ev.title}</span>
                </div>
                <Badge variant="outline">{ev.tag}</Badge>
              </div>
            ))
          )}
        </section>
      ) : null}

      {view === "Agenda" ? (
        <ul className="list-unstyled mb-0 border" style={{ borderRadius: "var(--radius)" }}>
          {events.map((ev, idx) => (
            <li key={ev.title} className={`p-3 d-flex flex-wrap align-items-center justify-content-between gap-2 ${idx > 0 ? "border-top" : ""}`}>
              <div className="d-flex align-items-center gap-3 small">
                <span className="font-monospace fg-3" style={{ minWidth: "7rem" }}>
                  May {ev.day} · {ev.time}
                </span>
                <span className="fw-medium">{ev.title}</span>
              </div>
              <Badge variant="outline">{ev.tag}</Badge>
            </li>
          ))}
        </ul>
      ) : null}
    </main>
  );
}
