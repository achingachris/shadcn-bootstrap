"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  const [mode, setMode] = useState<"guest" | "express" | null>(null);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header className="border-bottom pb-4">
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Checkout
        </h1>
        <p className="fg-3 mb-0">No account required.</p>
      </header>

      <div className="d-flex flex-column gap-2">
        <p className="small fg-3 mb-0 text-uppercase" style={{ letterSpacing: "0.06em" }}>
          Express pay
        </p>
        <div className="d-grid gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setMode("express")}
            style={
              mode === "express"
                ? { outline: "2px solid var(--foreground)", outlineOffset: 2 }
                : undefined
            }
          >
            Pay with Apple Pay
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setMode("express")}
            style={
              mode === "express"
                ? { outline: "2px solid var(--foreground)", outlineOffset: 2 }
                : undefined
            }
          >
            Pay with Google Pay
          </Button>
        </div>
        {mode === "express" ? (
          <p className="fg-3 small mb-0" role="status">
            Express pay sheet would open here in a live storefront.
          </p>
        ) : null}
      </div>

      <div className="d-flex align-items-center gap-3">
        <Separator className="w-auto flex-grow-1" />
        <span className="fg-3 small text-nowrap">or continue as guest</span>
        <Separator className="w-auto flex-grow-1" />
      </div>

      <form
        className="d-flex flex-column gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          setMode("guest");
        }}
      >
        <Field>
          <FieldLabel htmlFor="guest-email">Email</FieldLabel>
          <Input id="guest-email" type="email" required autoComplete="email" />
          <FieldDescription>Order updates go here. You can create an account later.</FieldDescription>
        </Field>
        <Button type="submit">Continue as guest</Button>
      </form>

      {mode === "guest" ? (
        <p className="fg-3 small mb-0" role="status">
          Guest checkout continues to shipping.
        </p>
      ) : null}

      <p className="small mb-0">
        Already shopping with us?{" "}
        <a href="#">Sign in</a>
      </p>
    </main>
  );
}
