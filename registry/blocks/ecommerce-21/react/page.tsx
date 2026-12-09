"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const methods = [
  {
    id: "standard",
    title: "Standard",
    eta: "Arrives Mar 18 to Mar 21",
    price: "$12",
  },
  {
    id: "express",
    title: "Express",
    eta: "Arrives Mar 14",
    price: "$24",
  },
  {
    id: "overnight",
    title: "Overnight",
    eta: "Arrives Mar 12 by 8pm",
    price: "$42",
  },
];

export default function Page() {
  const [method, setMethod] = useState("standard");

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "32rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Checkout</p>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
          Shipping method
        </h1>
      </header>

      <RadioGroup value={method} onValueChange={setMethod} aria-label="Shipping method" className="d-flex flex-column gap-2">
        {methods.map((item) => (
          <label
            key={item.id}
            htmlFor={`ship-${item.id}`}
            className="border p-3 d-flex align-items-start gap-3"
            style={
              method === item.id
                ? { outline: "2px solid var(--foreground)", outlineOffset: -2 }
                : undefined
            }
          >
            <div className="radio-group-item pt-1">
              <RadioGroupItem value={item.id} id={`ship-${item.id}`} />
            </div>
            <div className="flex-grow-1 min-w-0">
              <Label htmlFor={`ship-${item.id}`} className="fw-medium">
                {item.title}
              </Label>
              <p className="fg-3 small mb-0">{item.eta}</p>
            </div>
            <span className="fw-medium" style={{ fontVariantNumeric: "tabular-nums" }}>
              {item.price}
            </span>
          </label>
        ))}
      </RadioGroup>

      <Button type="button" className="align-self-start">
        Continue to payment
      </Button>
    </main>
  );
}
