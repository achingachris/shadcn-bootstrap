"use client";

import { useState } from "react";
import { Check, Copy, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

const traceId = "req_01j9x7f3k9m2p4";

export default function Page() {
  const [copied, setCopied] = useState(false);

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <section role="alert" className="w-100 d-flex flex-column gap-4" style={{ maxWidth: "40rem" }}>
        <div className="d-flex align-items-center justify-content-between border-bottom pb-3">
          <span className="font-monospace small fw-medium">HTTP 500</span>
          <span className="fg-3 small">Internal server error</span>
        </div>

        <h1
          className="mb-0"
          style={{
            fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
            letterSpacing: "-0.045em",
            lineHeight: 0.98,
          }}
        >
          Something broke on our side.
        </h1>

        <p className="fg-3 mb-0" style={{ lineHeight: 1.6 }}>
          We logged this failure automatically and notified the on-call engineer. Try reloading the page, or share the
          request ID below if the issue persists.
        </p>

        <div className="bg-1 border p-3 d-flex flex-wrap align-items-center justify-content-between gap-2" style={{ borderRadius: "var(--radius)" }}>
          <div>
            <span className="fg-3 d-block" style={{ fontSize: "0.75rem" }}>
              Request ID
            </span>
            <code className="font-monospace small">{traceId}</code>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              navigator.clipboard?.writeText(traceId).catch(() => {});
              setCopied(true);
            }}
          >
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {copied ? "Copied" : "Copy ID"}
          </Button>
        </div>

        <div className="d-flex flex-wrap gap-2 pt-2">
          <Button type="button" onClick={() => window.location.reload()}>
            <RefreshCw size={14} aria-hidden="true" />
            Reload page
          </Button>
          <Button variant="outline" asChild>
            <a href="#">View status page</a>
          </Button>
        </div>
      </section>
    </main>
  );
}
