"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const methods = [
  { id: "card", title: "Card", detail: "Visa, Mastercard, Amex" },
  { id: "paypal", title: "PayPal", detail: "Pay with your PayPal balance" },
  { id: "mpesa", title: "M-Pesa", detail: "Mobile money in Kenya" },
] as const;

export default function Page() {
  const [method, setMethod] = useState<(typeof methods)[number]["id"]>("card");

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "32rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Checkout</p>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
          Payment
        </h1>
      </header>

      <RadioGroup
        value={method}
        onValueChange={(value) => setMethod(value as typeof method)}
        aria-label="Payment method"
        className="d-flex flex-column gap-2"
      >
        {methods.map((item) => (
          <label
            key={item.id}
            htmlFor={`pay-${item.id}`}
            className="border p-3 d-flex align-items-start gap-3"
            style={
              method === item.id
                ? { outline: "2px solid var(--foreground)", outlineOffset: -2 }
                : undefined
            }
          >
            <div className="radio-group-item pt-1">
              <RadioGroupItem value={item.id} id={`pay-${item.id}`} />
            </div>
            <div>
              <Label htmlFor={`pay-${item.id}`} className="fw-medium">
                {item.title}
              </Label>
              <p className="fg-3 small mb-0">{item.detail}</p>
            </div>
          </label>
        ))}
      </RadioGroup>

      {method === "card" ? (
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="pay-card-number">Card number</FieldLabel>
            <Input id="pay-card-number" inputMode="numeric" autoComplete="cc-number" required />
          </Field>
          <div className="d-flex gap-3">
            <Field className="flex-grow-1">
              <FieldLabel htmlFor="pay-exp">Expiry</FieldLabel>
              <Input id="pay-exp" autoComplete="cc-exp" required />
            </Field>
            <Field className="flex-grow-1">
              <FieldLabel htmlFor="pay-cvc">CVC</FieldLabel>
              <Input id="pay-cvc" autoComplete="cc-csc" required />
            </Field>
          </div>
        </FieldGroup>
      ) : null}

      {method === "paypal" ? (
        <p className="fg-3 mb-0">You will confirm the payment on PayPal after placing the order.</p>
      ) : null}

      {method === "mpesa" ? (
        <Field>
          <FieldLabel htmlFor="mpesa-phone">M-Pesa phone number</FieldLabel>
          <Input id="mpesa-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="07xx xxx xxx" required />
          <FieldDescription>We send an STK push to this number.</FieldDescription>
        </Field>
      ) : null}

      <Button type="button" className="align-self-start">
        Pay now
      </Button>
    </main>
  );
}
