"use client";

import { useState } from "react";
import { Check, Lock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Page() {
  const [requested, setRequested] = useState(false);

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7">
      <section className="w-100 d-flex flex-column gap-4" style={{ maxWidth: "36rem" }}>
        <div className="d-flex align-items-center justify-content-between border-bottom pb-3">
          <span className="d-inline-flex align-items-center gap-2 small fw-medium">
            <Lock size={15} aria-hidden="true" />
            Restricted section
          </span>
          <Badge variant="outline">Current role: Editor</Badge>
        </div>

        <div>
          <h1 className="h2 mb-2" style={{ letterSpacing: "-0.04em" }}>
            Billing &amp; Invoices requires Admin access.
          </h1>
          <p className="fg-3 mb-0">
            Signed in as <span className="font-monospace">amina@northwind.com</span>. Workspace admins manage payment
            methods, tax records, and seat upgrades.
          </p>
        </div>

        {requested ? (
          <div role="status" className="bg-1 p-3 d-flex align-items-center gap-2 small" style={{ borderRadius: "var(--radius)" }}>
            <Check size={15} aria-hidden="true" />
            <span>Access request sent to Jordan Kim and Samir Rahman.</span>
          </div>
        ) : (
          <div className="d-flex flex-wrap gap-2">
            <Button type="button" onClick={() => setRequested(true)}>
              Request admin access
            </Button>
            <Button variant="outline" asChild>
              <a href="#">Back to overview</a>
            </Button>
          </div>
        )}
      </section>
    </main>
  );
}
