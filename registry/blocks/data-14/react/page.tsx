"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Chip } from "@/components/ui/chip";

const events = [
  { id: "e1", date: "May 2 · 14:15", kind: "Release", title: "v2.18.0 promoted to production", note: "Rolled out across us-east, eu-west, and ap-south with zero failed health checks." },
  { id: "e2", date: "May 2 · 11:40", kind: "Incident", title: "Webhook queue latency spike resolved", note: "Scaled Frankfurt consumer pool from 8 to 14 workers." },
  { id: "e3", date: "May 1 · 17:05", kind: "Security", title: "Quarterly SOC 2 access review completed", note: "100% of production IAM roles attested and logged." },
  { id: "e4", date: "Apr 29 · 09:30", kind: "Release", title: "Bootstrap 6 alpha.2 token bridge shipped", note: "Updated radius utilities and color-mix surface tokens." },
];

export default function Page() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? events : events.filter((e) => e.kind === filter);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "54rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Release log</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Timeline
          </h1>
        </div>
        <div className="d-flex flex-wrap gap-2" role="group" aria-label="Filter timeline">
          {["All", "Release", "Incident", "Security"].map((kind) => (
            <Chip key={kind} variant="outline" pressed={filter === kind} onPressedChange={() => setFilter(kind)}>
              {kind}
            </Chip>
          ))}
        </div>
      </header>

      <ol className="list-unstyled mb-0 position-relative" style={{ borderInlineStart: "1px solid var(--border)", paddingInlineStart: "1.5rem" }}>
        {visible.map((event) => (
          <li key={event.id} className="pb-5 position-relative">
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                insetInlineStart: "-1.8125rem",
                top: "0.35rem",
                width: "0.625rem",
                height: "0.625rem",
                borderRadius: "9999px",
                background: "var(--foreground)",
              }}
            />
            <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
              <span className="fg-3 small font-monospace">{event.date}</span>
              <Badge variant={event.kind === "Incident" ? "destructive" : "outline"}>{event.kind}</Badge>
            </div>
            <h2 className="h6 mb-1">{event.title}</h2>
            <p className="fg-3 small mb-0">{event.note}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
