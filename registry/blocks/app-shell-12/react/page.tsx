"use client";

import { useState } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Page() {
  const [attempts, setAttempts] = useState(0);

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7">
      <section role="alert" className="w-100 border-top border-bottom py-6 d-flex flex-column gap-4" style={{ maxWidth: "36rem" }}>
        <div className="d-flex align-items-center justify-content-between gap-2">
          <span className="d-inline-flex align-items-center gap-2 small fw-medium">
            <AlertTriangle size={16} aria-hidden="true" />
            Unable to load records
          </span>
          <span className="fg-3 small font-monospace">ERR_UPSTREAM_TIMEOUT</span>
        </div>

        <div>
          <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
            We could not reach the reporting service.
          </h1>
          <p className="fg-3 mb-0">
            Your workspace data is safe, but this view timed out after 10 seconds. Retry now or inspect the incident log.
          </p>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-3">
          <Button type="button" onClick={() => setAttempts((count) => count + 1)}>
            <RefreshCw size={14} aria-hidden="true" />
            Try again
          </Button>
          <a href="#" className="small fg-3">
            Check service status
          </a>
        </div>

        {attempts > 0 ? (
          <p role="status" className="fg-3 small mb-0 font-monospace">
            Retry #{attempts} queued · Request ID req_01j9x7f3k
          </p>
        ) : null}
      </section>
    </main>
  );
}
