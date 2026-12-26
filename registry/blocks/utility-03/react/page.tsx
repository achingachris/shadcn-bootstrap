"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

function ageFrom(dob: string) {
  // With a time, the date is read in the visitor's time zone; without one, in UTC.
  const born = new Date(`${dob}T00:00`);
  if (Number.isNaN(born.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - born.getFullYear();
  const month = today.getMonth() - born.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < born.getDate())) age -= 1;
  return age;
}

export default function Page() {
  const [dob, setDob] = useState("");
  const [result, setResult] = useState<"idle" | "allowed" | "blocked" | "invalid">("idle");

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
      <section className="w-100 border rounded-4 p-4 md:p-12 bg-body" style={{ maxWidth: "28rem" }}>
        {result === "allowed" ? (
          <div>
            <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
              Welcome in
            </h1>
            <p className="fg-3 mb-4">You meet the age requirement for this catalog.</p>
            <Button type="button" variant="outline" onClick={() => setResult("idle")}>
              Reset gate
            </Button>
          </div>
        ) : (
          <form
            className="d-flex flex-column gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              const age = ageFrom(dob);
              if (age === null) {
                setResult("invalid");
                return;
              }
              setResult(age >= 18 ? "allowed" : "blocked");
            }}
          >
            <div>
              <p className="fg-3 small mb-1">Age verification</p>
              <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
                Confirm your date of birth
              </h1>
              <p className="fg-3 mb-0">You must be 18 or older to continue.</p>
            </div>

            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="age-dob">Date of birth</FieldLabel>
                <Input
                  id="age-dob"
                  type="date"
                  required
                  value={dob}
                  onChange={(event) => {
                    setDob(event.target.value);
                    setResult("idle");
                  }}
                />
                <FieldDescription>We only use this check for access. It is not stored.</FieldDescription>
              </Field>
            </FieldGroup>

            {result === "blocked" ? (
              <p className="small mb-0" role="alert" style={{ color: "var(--destructive)" }}>
                You do not meet the age requirement.
              </p>
            ) : null}
            {result === "invalid" ? (
              <p className="small mb-0" role="alert" style={{ color: "var(--destructive)" }}>
                Enter a valid date of birth.
              </p>
            ) : null}

            <Button type="submit">Continue</Button>
          </form>
        )}
      </section>
    </main>
  );
}
