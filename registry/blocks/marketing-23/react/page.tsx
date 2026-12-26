"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";

const rate = 8;

export default function Page() {
  const [seats, setSeats] = useState(12);

  return (
    <section className="px-7 py-11">
      <div className="d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
        <h2 className="mb-0" style={{ letterSpacing: "-0.03em" }}>
          Price it by the seat
        </h2>
        <p className="mb-0 fw-semibold" style={{ fontSize: "clamp(3rem, 8vw, 4.5rem)", letterSpacing: "-0.06em", lineHeight: 0.9, fontVariantNumeric: "tabular-nums" }}>
          ${seats * rate}
          <span className="fg-3" style={{ fontSize: "1rem", letterSpacing: "0", fontWeight: 500 }}>
            {" "}
            / month
          </span>
        </p>
        <Field>
          <FieldLabel htmlFor="seats">Seats, {seats}</FieldLabel>
          <Slider id="seats" min={1} max={80} value={seats} onValueChange={setSeats} />
          <p className="fg-3 small mb-0">
            {seats} × ${rate}
          </p>
        </Field>
        <Button className="align-self-start">Start with {seats} seats</Button>
      </div>
    </section>
  );
}
