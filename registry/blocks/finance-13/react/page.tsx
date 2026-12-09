"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import styles from "./page.module.css";

const current = {
  name: "Starter",
  price: "$12",
  features: ["1 workspace", "3 seats", "Basic reports"],
};

const next = {
  name: "Pro",
  price: "$29",
  features: ["Unlimited workspaces", "10 seats", "Advanced reports", "Priority support"],
};

export default function Page() {
  const [open, setOpen] = useState(true);

  return (
    <main className="min-vh-100 position-relative p-4 md:p-7">
      <div className="mx-auto" style={{ maxWidth: "40rem" }} aria-hidden={open || undefined}>
        <p className="fg-3 small mb-1">Billing</p>
        <h1 className="h2 mb-3" style={{ letterSpacing: "-0.04em" }}>
          Your plan
        </h1>
        <p className="mb-4">
          You are on Starter. Upgrade when you need more seats or advanced reports.
        </p>
        <Button type="button" onClick={() => setOpen(true)}>
          Compare upgrade
        </Button>
      </div>

      {open ? (
        <div
          className={`position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-4 ${styles.backdrop}`}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="upgrade-title"
            className={`p-4 md:p-5 ${styles.panel}`}
          >
            <div className="d-flex align-items-start justify-content-between gap-3 mb-4">
              <div>
                <Badge variant="outline" className="mb-2">
                  Upgrade
                </Badge>
                <h2 id="upgrade-title" className="h4 mb-1" style={{ letterSpacing: "-0.03em" }}>
                  Move to Pro
                </h2>
                <p className="fg-3 small mb-0">Keep your data. Unlock the next tier today.</p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Close upgrade dialog"
                onClick={() => setOpen(false)}
              >
                <X size={16} aria-hidden="true" />
              </Button>
            </div>

            <div className="d-grid grid-cols-2 gap-3 mb-4">
              <div className="border rounded-3 p-3">
                <p className="fg-3 small mb-1">Current</p>
                <p className="fw-semibold mb-1">{current.name}</p>
                <p className="mb-3">
                  <span className="h4 mb-0" style={{ letterSpacing: "-0.03em" }}>
                    {current.price}
                  </span>
                  <span className="fg-3 small">/mo</span>
                </p>
                <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                  {current.features.map((feature) => (
                    <li key={feature} className="d-flex align-items-start gap-2 small">
                      <Check size={14} className="flex-shrink-0 mt-1" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className="rounded-3 p-3"
                style={{ background: "var(--foreground)", color: "var(--background)" }}
              >
                <p className="small mb-1" style={{ opacity: 0.78 }}>
                  Next
                </p>
                <p className="fw-semibold mb-1" style={{ color: "inherit" }}>
                  {next.name}
                </p>
                <p className="mb-3" style={{ color: "inherit" }}>
                  <span className="h4 mb-0" style={{ color: "inherit", letterSpacing: "-0.03em" }}>
                    {next.price}
                  </span>
                  <span className="small" style={{ opacity: 0.78 }}>
                    /mo
                  </span>
                </p>
                <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                  {next.features.map((feature) => (
                    <li key={feature} className="d-flex align-items-start gap-2 small">
                      <Check size={14} className="flex-shrink-0 mt-1" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Separator className="mb-4" />

            <div className="d-flex flex-wrap gap-2">
              <Button type="button" className="flex-grow-1">
                Upgrade to Pro
              </Button>
              <Button type="button" variant="outline" className="flex-grow-1" onClick={() => setOpen(false)}>
                Stay on Starter
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
