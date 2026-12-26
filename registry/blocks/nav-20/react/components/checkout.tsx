"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Stepper, StepperIndicator, StepperItem, StepperTitle } from "@/components/ui/stepper";

const steps = [
  { title: "Account", field: "Email", id: "checkout-email", type: "email", placeholder: "amina@acme.com" },
  { title: "Shipping", field: "Address", id: "checkout-address", type: "text", placeholder: "12 Harambee Avenue" },
  { title: "Payment", field: "Card", id: "checkout-card", type: "text", placeholder: "4242 4242 4242 4242" },
  { title: "Review", field: "Order note", id: "checkout-note", type: "text", placeholder: "Leave at reception" },
];

export function Checkout() {
  const [step, setStep] = React.useState(1);
  const [values, setValues] = React.useState<Record<string, string>>({});
  const current = steps[step - 1];

  return (
    <main className="d-flex min-vh-100 flex-column gap-5 p-7">
      <div style={{ maxWidth: "40rem" }}>
        <h1 className="h3 mb-4">Checkout</h1>
        <Stepper value={step} orientation="horizontal" className="w-100">
          {steps.map((item, index) => (
            <StepperItem key={item.title} step={index + 1}>
              <StepperIndicator />
              <StepperTitle>{item.title}</StepperTitle>
            </StepperItem>
          ))}
        </Stepper>
      </div>
      <form
        className="d-grid gap-3"
        style={{ maxWidth: "24rem" }}
        onSubmit={(event) => {
          event.preventDefault();
          setStep((value) => Math.min(steps.length, value + 1));
        }}
      >
        <div className="d-grid gap-2">
          <Label className="mb-0" htmlFor={current.id}>{current.field}</Label>
          <Input
            id={current.id}
            type={current.type}
            placeholder={current.placeholder}
            value={values[current.id] ?? ""}
            onChange={(event) => {
              const { value } = event.target;
              setValues((prev) => ({ ...prev, [current.id]: value }));
            }}
          />
        </div>
        <div className="d-flex gap-2">
          <Button type="button" variant="outline" disabled={step === 1} onClick={() => setStep((value) => Math.max(1, value - 1))}>
            Back
          </Button>
          <Button type="submit">{step === steps.length ? "Place order" : "Continue"}</Button>
        </div>
      </form>
    </main>
  );
}
