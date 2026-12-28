"use client";

import { useEffect, useRef } from "react";
import { Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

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
  const content = useRef<HTMLDialogElement>(null);

  // Open on load, as after a click on a feature the plan doesn't have.
  useEffect(() => {
    let canceled = false;
    import("bootstrap").then(({ Dialog: BootstrapDialog }) => {
      if (!canceled && content.current && !content.current.open) {
        void BootstrapDialog.getOrCreateInstance(content.current).show();
      }
    });
    return () => {
      canceled = true;
    };
  }, []);

  return (
    <main className="min-vh-100 p-4 md:p-7">
      <div className="mx-auto" style={{ maxWidth: "40rem" }}>
        <p className="fg-3 small mb-1">Billing</p>
        <h1 className="h2 mb-3" style={{ letterSpacing: "-0.04em" }}>
          Your plan
        </h1>
        <p className="mb-4">
          You are on Starter. Upgrade when you need more seats or advanced reports.
        </p>
        <Dialog>
          <DialogTrigger asChild>
            <Button type="button">Compare upgrade</Button>
          </DialogTrigger>
          <DialogContent ref={content} style={{ width: "min(100%, 34rem)" }}>
            <DialogHeader>
              <Badge variant="outline" className="align-self-start">
                Upgrade
              </Badge>
              <DialogTitle>Move to Pro</DialogTitle>
              <DialogDescription>Keep your data. Unlock the next tier today.</DialogDescription>
            </DialogHeader>

            <div className="d-grid grid-cols-2 gap-3">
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

            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Stay on Starter
                </Button>
              </DialogClose>
              <Button type="button">Upgrade to Pro</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  );
}
