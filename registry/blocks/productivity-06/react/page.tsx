"use client";

import { useMemo, useState } from "react";
import { CalendarPlus, Check } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const attendees = [
  { id: "a1", name: "Amara Osei", initials: "AO", busy: ["10:00", "14:00"] },
  { id: "a2", name: "Noah Kim", initials: "NK", busy: ["11:00", "15:00"] },
  { id: "a3", name: "Priya Nair", initials: "PN", busy: ["09:00", "13:00"] },
];

const slots = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];

export default function Page() {
  const [title, setTitle] = useState("Blocks design review");
  const [duration, setDuration] = useState("30");
  const [selected, setSelected] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);

  const availability = useMemo(
    () =>
      slots.map((slot) => {
        const free = attendees.filter((person) => !person.busy.includes(slot));
        return { slot, freeCount: free.length, free };
      }),
    [],
  );

  const best = availability.filter((item) => item.freeCount === attendees.length);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "64rem" }}>
      <header>
        <p className="fg-3 small mb-1">Calendar</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Find a time
        </h1>
      </header>

      <Row className="g-4">
        <Col lg={4} className="d-flex flex-column gap-4">
          <Field>
            <FieldLabel htmlFor="meeting-title">Meeting title</FieldLabel>
            <Input id="meeting-title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </Field>
          <Field>
            <FieldLabel htmlFor="meeting-duration">Duration (minutes)</FieldLabel>
            <NativeSelect
              id="meeting-duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              <NativeSelectOption value="15">15</NativeSelectOption>
              <NativeSelectOption value="30">30</NativeSelectOption>
              <NativeSelectOption value="45">45</NativeSelectOption>
              <NativeSelectOption value="60">60</NativeSelectOption>
            </NativeSelect>
          </Field>
          <div className="d-flex flex-column gap-2">
            <p className="small fw-medium mb-0">Attendees</p>
            <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
              {attendees.map((person) => (
                <li key={person.id} className="d-flex align-items-center gap-2">
                  <Avatar size="sm">
                    <AvatarFallback>{person.initials}</AvatarFallback>
                  </Avatar>
                  <span className="small">{person.name}</span>
                </li>
              ))}
            </ul>
          </div>
          {best.length > 0 && (
            <p className="fg-3 small mb-0">
              {best.length} open slot{best.length === 1 ? "" : "s"} for everyone.
            </p>
          )}
        </Col>

        <Col lg={8}>
          <div className="border" style={{ borderRadius: "var(--radius)" }}>
            <div className="px-4 py-3 border-bottom d-flex align-items-center justify-content-between">
              <h2 className="h6 mb-0">Thursday, Mar 12</h2>
              <Badge variant="outline">{duration} min</Badge>
            </div>
            <ul className="list-unstyled mb-0">
              {availability.map((item, idx) => {
                const everyoneFree = item.freeCount === attendees.length;
                const isSelected = selected === item.slot;
                return (
                  <li key={item.slot} className={idx > 0 ? "border-top" : ""}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      disabled={!everyoneFree || booked}
                      onClick={() => {
                        setSelected(item.slot);
                        setBooked(false);
                      }}
                      className={`w-100 text-start border-0 p-3 d-flex align-items-center justify-content-between gap-3 ${
                        isSelected ? "bg-1" : "bg-transparent"
                      }`}
                      style={{ cursor: everyoneFree && !booked ? "pointer" : "not-allowed", opacity: everyoneFree ? 1 : 0.45 }}
                    >
                      <span className="font-monospace small fw-medium">{item.slot}</span>
                      <span className="fg-3 small">
                        {everyoneFree ? "Everyone free" : `${item.freeCount}/${attendees.length} free`}
                      </span>
                      {isSelected && <Check size={16} aria-hidden="true" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mt-3">
            <p className="fg-3 small mb-0">
              {selected ? `Selected ${selected} for ${title || "untitled meeting"}` : "Pick an open slot to continue."}
            </p>
            <Button
              type="button"
              size="sm"
              disabled={!selected || booked}
              onClick={() => setBooked(true)}
            >
              <CalendarPlus size={14} aria-hidden="true" />
              {booked ? "Scheduled" : "Schedule meeting"}
            </Button>
          </div>
        </Col>
      </Row>
    </main>
  );
}
