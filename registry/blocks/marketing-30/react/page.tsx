"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function Page() {
  const [joined, setJoined] = useState(false);

  return (
    <section className="px-7 py-11">
      <p className="fg-3 small mb-2">June cohort</p>
      <h2 className="mb-3" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", letterSpacing: "-0.05em", lineHeight: 0.95 }}>
        {joined ? "You are 1,284" : "1,283 people are ahead"}
      </h2>
      <p className="mb-4" style={{ maxWidth: "28rem" }}>
        {joined ? "We write once, when a seat is ready. That note is the only one from this list." : "Leave an address. The note says how to claim the seat, and nothing before it."}
      </p>
      {joined ? (
        <Button type="button" variant="outline" onClick={() => setJoined(false)}>
          Use a different address
        </Button>
      ) : (
        <form
          className="d-flex flex-column gap-3"
          style={{ maxWidth: "22rem" }}
          onSubmit={(event) => {
            event.preventDefault();
            setJoined(true);
          }}
        >
          <Field>
            <FieldLabel htmlFor="waitlist-email">Email</FieldLabel>
            <Input id="waitlist-email" type="email" required autoComplete="email" placeholder="amina@acme.com" />
          </Field>
          <Button type="submit" className="align-self-start">
            Join the list
          </Button>
        </form>
      )}
    </section>
  );
}
