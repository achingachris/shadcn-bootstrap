"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Status = "idle" | "applied" | "invalid" | "expired";

const rules: Record<string, Status> = {
  SPRING20: "applied",
  OLDCODE: "expired",
};

export default function Page() {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);

  const apply = () => {
    const code = value.trim().toUpperCase();
    if (!code) return;
    const next = rules[code] ?? "invalid";
    setStatus(next);
    setAppliedCode(next === "applied" ? code : null);
  };

  const clear = () => {
    setStatus("idle");
    setAppliedCode(null);
    setValue("");
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Checkout</p>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
          Coupon
        </h1>
      </header>

      <p className="fg-3 small mb-0">
        Try <code>SPRING20</code>, <code>OLDCODE</code>, or any other value.
      </p>

      {status === "applied" && appliedCode ? (
        <Alert>
          <AlertTitle className="d-flex align-items-center gap-2">
            <Check size={16} aria-hidden="true" />
            Coupon applied
          </AlertTitle>
          <AlertDescription>
            <span className="d-flex align-items-center justify-content-between gap-2 flex-wrap">
              <span>
                <strong>{appliedCode}</strong> saves 20% on this order.
              </span>
              <Button type="button" variant="outline" size="sm" onClick={clear}>
                <X size={14} aria-hidden="true" />
                Remove
              </Button>
            </span>
          </AlertDescription>
        </Alert>
      ) : (
        <Field>
          <FieldLabel htmlFor="coupon">Discount code</FieldLabel>
          <div className="d-flex flex-wrap gap-2">
            <Input
              id="coupon"
              className="flex-grow-1"
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  apply();
                }
              }}
              placeholder="Enter code"
              autoComplete="off"
              aria-invalid={status === "invalid" || status === "expired"}
            />
            <Button type="button" onClick={apply}>
              Apply
            </Button>
          </div>
          {status === "invalid" ? (
            <FieldDescription className="text-danger">That code is not valid.</FieldDescription>
          ) : null}
          {status === "expired" ? (
            <FieldDescription className="text-danger">That code has expired.</FieldDescription>
          ) : null}
        </Field>
      )}
    </main>
  );
}
