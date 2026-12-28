"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

const revisions = [
  { id: "v14", time: "Today, 14:02", author: "Amara Osei", summary: "Tightened webhook retry backoff to exponential 5m cap.", current: true, changes: ["Updated retry schedule", "Added dead-letter alert"] },
  { id: "v13", time: "Yesterday, 18:15", author: "Noah Kim", summary: "Added EU regional endpoint documentation.", current: false, changes: ["Documented eu-west base URL", "Fixed curl example headers"] },
  { id: "v12", time: "Apr 29, 11:40", author: "Priya Nair", summary: "Bumped API version header to 2026-04-01.", current: false, changes: ["Updated default header", "Deprecated v1 pagination cursor"] },
];

export default function Page() {
  const [selectedId, setSelectedId] = useState("v13");
  const [restored, setRestored] = useState<string | null>(null);
  const selected = revisions.find((r) => r.id === selectedId) ?? revisions[0];

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "66rem" }}>
      <header>
        <p className="fg-3 small mb-1">API Policy Document</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Version history
        </h1>
      </header>

      <Row className="g-4">
        <Col md={5}>
          <ul className="list-unstyled mb-0 border" style={{ borderRadius: "var(--radius)" }}>
            {revisions.map((rev, idx) => (
              <li key={rev.id} className={idx > 0 ? "border-top" : ""}>
                <button
                  type="button"
                  aria-current={selectedId === rev.id ? "true" : undefined}
                  onClick={() => {
                    setSelectedId(rev.id);
                    setRestored(null);
                  }}
                  className={`w-100 text-start border-0 p-3 d-flex flex-column gap-1 ${selectedId === rev.id ? "bg-1" : "bg-transparent"}`}
                  style={{ cursor: "pointer" }}
                >
                  <div className="d-flex align-items-center justify-content-between gap-2">
                    <span className="font-monospace small fw-semibold">{rev.id}</span>
                    {rev.current ? <Badge variant="secondary">Current</Badge> : <span className="fg-3 small">{rev.time}</span>}
                  </div>
                  <span className="small fw-medium">{rev.author}</span>
                  <span className="fg-3 small text-truncate">{rev.summary}</span>
                </button>
              </li>
            ))}
          </ul>
        </Col>

        <Col md={7}>
          <section className="border p-4 h-100 d-flex flex-column justify-content-between gap-4" style={{ borderRadius: "var(--radius)" }}>
            <div>
              <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                <h2 className="h5 font-monospace mb-0">Revision {selected.id}</h2>
                <span className="fg-3 small">{selected.time}</span>
              </div>
              <p className="small mb-3">{selected.summary}</p>
              <p className="fg-3 small fw-medium mb-2">Changes in this revision</p>
              <ul className="small fg-3 mb-0 ps-3">
                {selected.changes.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="d-flex align-items-center justify-content-between border-top pt-3">
              <span className="fg-3 small" aria-live="polite">
                {restored ? `Restored ${restored} as a new draft.` : `Authored by ${selected.author}`}
              </span>
              <Button type="button" size="sm" variant="outline" disabled={selected.current} onClick={() => setRestored(selected.id)}>
                <RotateCcw size={13} aria-hidden="true" />
                Restore {selected.id}
              </Button>
            </div>
          </section>
        </Col>
      </Row>
    </main>
  );
}
