"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function Page() {
  const [told, setTold] = useState(false);

  return (
    <section className="d-flex min-vh-100 flex-column justify-content-between px-7 py-11">
      <p className="mb-0 fw-medium">Acme</p>
      <div>
        <p className="fg-3 mb-2">Spring 2027</p>
        <h1 className="mb-4" style={{ fontSize: "clamp(3rem, 8vw, 6rem)", letterSpacing: "-0.06em", lineHeight: 0.9 }}>
          Not open yet.
        </h1>
        {told ? (
          <div>
            <p className="mb-3">We will write when the door opens.</p>
            <Button type="button" variant="outline" onClick={() => setTold(false)}>
              Use a different address
            </Button>
          </div>
        ) : (
          <form
            className="d-flex flex-column gap-3"
            style={{ maxWidth: "22rem" }}
            onSubmit={(event) => {
              event.preventDefault();
              setTold(true);
            }}
          >
            <Field>
              <FieldLabel htmlFor="soon-email">Email</FieldLabel>
              <Input id="soon-email" type="email" required autoComplete="email" placeholder="amina@acme.com" />
            </Field>
            <Button type="submit" className="align-self-start">
              Tell me
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
