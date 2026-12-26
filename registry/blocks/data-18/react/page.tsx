"use client";

import { useState } from "react";
import { Check, Clock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const dates = ["Tue, May 5", "Wed, May 6", "Thu, May 7", "Fri, May 8"];
const slots = ["09:00", "09:30", "10:30", "11:00", "13:30", "14:00", "15:30", "16:00"];

export default function Page() {
  const [date, setDate] = useState(dates[1]);
  const [slot, setSlot] = useState("10:30");
  const [tz, setTz] = useState("UTC+00:00 (London)");
  const [confirmed, setConfirmed] = useState(false);

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "58rem" }}>
      <section className="border p-4 md:p-6" style={{ borderRadius: "var(--radius)" }}>
        <Row className="g-5">
          <Col md={5} className="d-flex flex-column justify-content-between gap-4">
            <div>
              <p className="fg-3 small mb-1">30-minute walkthrough</p>
              <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
                Architecture review
              </h1>
              <p className="fg-3 small mb-0">
                Meet with a solutions engineer to review tokens, registry setup, and SSO requirements.
              </p>
            </div>
            <div className="d-flex flex-column gap-2">
              <label htmlFor="tz-select" className="fg-3 small d-inline-flex align-items-center gap-1">
                <Clock size={13} aria-hidden="true" />
                Timezone
              </label>
              <NativeSelect id="tz-select" value={tz} onChange={(e) => setTz(e.target.value)}>
                <NativeSelectOption value="UTC+00:00 (London)">UTC+00:00 (London)</NativeSelectOption>
                <NativeSelectOption value="UTC-05:00 (New York)">UTC-05:00 (New York)</NativeSelectOption>
                <NativeSelectOption value="UTC+03:00 (Nairobi)">UTC+03:00 (Nairobi)</NativeSelectOption>
              </NativeSelect>
            </div>
          </Col>

          <Col md={7} className="d-flex flex-column gap-4">
            <div>
              <p className="small fw-medium mb-2">1. Pick a day</p>
              <div className="d-flex flex-wrap gap-2">
                {dates.map((d) => (
                  <Button
                    key={d}
                    type="button"
                    size="sm"
                    variant={date === d ? "default" : "outline"}
                    aria-pressed={date === d}
                    onClick={() => {
                      setDate(d);
                      setConfirmed(false);
                    }}
                  >
                    {d}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <p className="small fw-medium mb-2">2. Pick a slot</p>
              <div className="d-grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(5.5rem, 1fr))" }}>
                {slots.map((s) => (
                  <Button
                    key={s}
                    type="button"
                    size="sm"
                    variant={slot === s ? "default" : "outline"}
                    aria-pressed={slot === s}
                    onClick={() => {
                      setSlot(s);
                      setConfirmed(false);
                    }}
                    className="font-monospace"
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </div>

            <div className="border-top pt-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
              <span className="small fg-3">
                {date} at <strong className="fg-body font-monospace">{slot}</strong> · {tz}
              </span>
              <Button type="button" onClick={() => setConfirmed(true)}>
                {confirmed ? <Check size={14} aria-hidden="true" /> : null}
                {confirmed ? "Booking confirmed" : "Confirm slot"}
              </Button>
            </div>
          </Col>
        </Row>
      </section>
    </main>
  );
}
