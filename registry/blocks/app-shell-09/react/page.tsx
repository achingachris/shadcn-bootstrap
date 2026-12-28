"use client";

import { useState } from "react";
import { ArrowLeft, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import styles from "./page.module.css";

const records = [
  { id: "INC-204", title: "Webhook retry delay on eu-west", severity: "High", owner: "Samir Rahman", updated: "8m ago", summary: "Elevated p99 delivery latency for outgoing webhooks in Frankfurt. Queue depth is draining after scaling workers from 6 to 10." },
  { id: "INC-203", title: "PDF export font fallback for Arabic", severity: "Medium", owner: "Mei Lin", updated: "2h ago", summary: "Exported weekly briefs dropped bold weights when RTL headings were present. Fixed by bundling the static font weight in the worker image." },
  { id: "INC-202", title: "SSO callback redirect loop on Safari", severity: "High", owner: "Jordan Kim", updated: "Yesterday", summary: "Strict cookie partitioning cleared the transient OIDC state parameter. Switched to PKCE session storage." },
  { id: "INC-201", title: "CSV import skipped trailing blank column", severity: "Low", owner: "Amina Okonkwo", updated: "3d ago", summary: "Updated parser to preserve explicit null values on the final column." },
];

export default function Page() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("INC-204");
  const [mobileDetail, setMobileDetail] = useState(false);

  const visible = records.filter(
    (r) =>
      r.title.toLowerCase().includes(query.toLowerCase()) ||
      r.id.toLowerCase().includes(query.toLowerCase()),
  );
  const current = records.find((r) => r.id === selectedId) ?? records[0];

  return (
    <div className={styles.wrap} data-detail={mobileDetail ? "true" : undefined}>
      <aside className={styles.master} aria-label="Incident list">
        <div className="p-3 border-bottom d-flex flex-column gap-2">
          <div className="d-flex align-items-center justify-content-between">
            <h1 className="h5 mb-0">Incidents</h1>
            <span className="fg-3 small" style={{ fontVariantNumeric: "tabular-nums" }}>
              {visible.length}
            </span>
          </div>
          <div className="d-flex align-items-center gap-2 border px-2" style={{ borderRadius: "var(--radius)" }}>
            <Search size={14} className="fg-3 flex-shrink-0" aria-hidden="true" />
            <Input
              aria-label="Filter incidents"
              placeholder="Filter by ID or title"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="border-0 shadow-none form-control-sm px-0"
            />
          </div>
        </div>

        <ul className="list-unstyled mb-0">
          {visible.map((item) => {
            const active = item.id === current.id;
            return (
              <li key={item.id} className="border-bottom">
                <button
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => {
                    setSelectedId(item.id);
                    setMobileDetail(true);
                  }}
                  className="w-100 text-start border-0 p-3 d-flex flex-column gap-1"
                  style={{
                    background: active ? "var(--muted)" : "transparent",
                    color: "var(--foreground)",
                    cursor: "pointer",
                  }}
                >
                  <div className="d-flex align-items-center justify-content-between gap-2 w-100">
                    <span className="font-monospace small fg-3">{item.id}</span>
                    <Badge variant={item.severity === "High" ? "destructive" : "outline"}>{item.severity}</Badge>
                  </div>
                  <p className="mb-0 small fw-medium">{item.title}</p>
                  <p className="mb-0 fg-3" style={{ fontSize: "0.75rem" }}>
                    {item.owner} · {item.updated}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      <main className={styles.detail}>
        <div className="md:d-none mb-3">
          <Button type="button" variant="ghost" size="sm" className="px-0" onClick={() => setMobileDetail(false)}>
            <ArrowLeft size={14} aria-hidden="true" />
            Back to list
          </Button>
        </div>

        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-4">
          <div className="d-flex align-items-center gap-2">
            <span className="font-monospace small fg-3">{current.id}</span>
            <Badge variant={current.severity === "High" ? "destructive" : "outline"}>{current.severity} severity</Badge>
          </div>
          <span className="fg-3 small">Updated {current.updated}</span>
        </div>

        <h2 className="h3 mb-3" style={{ letterSpacing: "-0.03em" }}>
          {current.title}
        </h2>
        <p className="mb-4" style={{ maxWidth: "42rem", lineHeight: 1.65 }}>
          {current.summary}
        </p>

        <dl className="d-grid grid-cols-1 sm:grid-cols-2 gap-3 border-top pt-4 mb-0 small" style={{ maxWidth: "30rem" }}>
          <div>
            <dt className="fg-3 fw-normal">Incident owner</dt>
            <dd className="mb-0 fw-medium">{current.owner}</dd>
          </div>
          <div>
            <dt className="fg-3 fw-normal">Status</dt>
            <dd className="mb-0 fw-medium">Monitoring fix</dd>
          </div>
        </dl>
      </main>
    </div>
  );
}
