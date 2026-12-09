"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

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

const highlights = [
  ["Faster CSV exports", "Billing exports finish in under a minute for Team plans."],
  ["Quieter notifications", "Digest mode batches non-urgent alerts into one morning email."],
  ["Audit trail filters", "Filter by actor, resource, and date without leaving the log."],
];

export default function Page() {
  const [autoOpen, setAutoOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const el = document.getElementById("overlay-22-whats-new");
      if (!el) return;
      import("bootstrap").then(({ Dialog: BsDialog }) => {
        BsDialog.getOrCreateInstance(el).show();
        setAutoOpen(true);
      });
    }, 400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "44rem" }}>
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-5">
          <div>
            <p className="fg-3 small mb-2">Home</p>
            <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
              Welcome back
            </h1>
          </div>
          <Dialog id="overlay-22-whats-new">
            <DialogTrigger asChild>
              <Button variant="outline">
                <Sparkles size={15} aria-hidden="true" />
                What&apos;s new
              </Button>
            </DialogTrigger>
            <DialogContent style={{ width: "min(100%, 28rem)" }}>
              <DialogHeader>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <DialogTitle className="mb-0">What&apos;s new in 0.0.6</DialogTitle>
                  <Badge variant="secondary">Mar 2026</Badge>
                </div>
                <DialogDescription>Three highlights from this release. Skim now or reopen anytime.</DialogDescription>
              </DialogHeader>
              <ol className="list-unstyled d-flex flex-column gap-3 mb-0">
                {highlights.map(([title, body], index) => (
                  <li key={title} className="d-flex gap-3 border-top pt-3">
                    <span className="fg-3 small" style={{ width: "1.5rem", fontVariantNumeric: "tabular-nums" }}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="mb-1 fw-medium">{title}</p>
                      <p className="fg-3 small mb-0">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button">Got it</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <p className="fg-3 small mb-0">
          {autoOpen
            ? "The popup opened once on load so you can see the pattern; use the button to reopen it."
            : "Opening release notes…"}
        </p>
      </div>
    </main>
  );
}
