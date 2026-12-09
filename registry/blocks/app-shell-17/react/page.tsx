"use client";

import { useState } from "react";
import { RefreshCw, WifiOff } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const cached = [
  ["Q3 Launch Brief", "Synced 4m ago · 2 unsaved edits queued"],
  ["Friday Summary #19", "Synced 18m ago · Read-only"],
  ["API Rate Policy", "Synced 1h ago · Read-only"],
];

export default function Page() {
  const [checking, setChecking] = useState(false);

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7">
      <section className="w-100 d-flex flex-column gap-4" style={{ maxWidth: "38rem" }}>
        <div className="d-flex align-items-center justify-content-between border-bottom pb-3">
          <span className="d-inline-flex align-items-center gap-2 small fw-medium">
            <WifiOff size={15} aria-hidden="true" />
            Offline mode
          </span>
          <Badge variant="outline">2 edits queued</Badge>
        </div>

        <div>
          <h1 className="h2 mb-2" style={{ letterSpacing: "-0.04em" }}>
            You are offline.
          </h1>
          <p className="fg-3 mb-0">
            Changes you make are saved in this browser and will sync automatically when your connection returns.
          </p>
        </div>

        <div>
          <Button type="button" onClick={() => setChecking((value) => !value)}>
            <RefreshCw size={14} aria-hidden="true" />
            {checking ? "Still offline, check again" : "Retry connection"}
          </Button>
        </div>

        <div className="border-top pt-4">
          <p className="fg-3 small fw-medium mb-3">Available offline</p>
          <ul className="list-unstyled mb-0">
            {cached.map(([title, meta]) => (
              <li key={title} className="border-top py-3 d-flex flex-wrap justify-content-between gap-2 small">
                <span className="fw-medium">{title}</span>
                <span className="fg-3">{meta}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
