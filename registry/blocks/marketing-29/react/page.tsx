"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function Page() {
  const [sent, setSent] = useState(false);

  return (
    <section className="px-7 py-11">
      <div className="d-flex flex-column lg:flex-row align-items-start justify-content-between gap-4 border-top pt-4">
        <div style={{ maxWidth: "22rem" }}>
          <h2 className="h3 mb-2">A letter on the first Monday</h2>
          <p className="mb-0">One email a month. No product pitches. Leave any time from the letter itself.</p>
        </div>
        {sent ? (
          <div>
            <p className="fw-medium mb-2">You are on the list.</p>
            <Button type="button" variant="outline" onClick={() => setSent(false)}>
              Use a different address
            </Button>
          </div>
        ) : (
          <form
            className="d-flex flex-column gap-3"
            style={{ minWidth: "min(100%, 22rem)" }}
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <Field>
              <FieldLabel htmlFor="letter">Email</FieldLabel>
              <Input id="letter" type="email" required autoComplete="email" placeholder="amina@acme.com" />
            </Field>
            <Button type="submit" className="align-self-start">
              Subscribe
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
