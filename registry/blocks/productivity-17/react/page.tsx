"use client";

import { useState } from "react";
import { Megaphone } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";

interface Update {
  id: string;
  time: string;
  status: string;
  body: string;
}

const seed: Update[] = [
  {
    id: "u1",
    time: "14:42",
    status: "Investigating",
    body: "Elevated error rates on the docs CDN. Engineering is checking the latest deploy.",
  },
  {
    id: "u2",
    time: "14:55",
    status: "Identified",
    body: "Root cause is a bad edge cache key after the 0.0.6 docs build. Rollback started.",
  },
  {
    id: "u3",
    time: "15:08",
    status: "Monitoring",
    body: "Rollback complete. Traffic is recovering. Watching error budget for 30 minutes.",
  },
];

export default function Page() {
  const [updates, setUpdates] = useState(seed);
  const [draft, setDraft] = useState("");
  const [severity, setSeverity] = useState("SEV-2");

  const postUpdate = (event: React.FormEvent) => {
    event.preventDefault();
    const body = draft.trim();
    if (!body) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    setUpdates((prev) => [{ id: `u${Date.now()}`, time, status: "Update", body }, ...prev]);
    setDraft("");
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "72rem" }}>
      <header className="d-flex flex-wrap align-items-start justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">INC-204 · Open</p>
          <h1 className="h2 mb-2" style={{ letterSpacing: "-0.04em" }}>
            Docs CDN elevated errors
          </h1>
          <div className="d-flex flex-wrap gap-2">
            <Badge variant="destructive">{severity}</Badge>
            <Badge variant="outline">Customer facing</Badge>
            <Badge variant="outline">Started 14:38</Badge>
          </div>
        </div>
        <NativeSelect
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
          aria-label="Severity"
          style={{ width: "8rem" }}
        >
          <NativeSelectOption>SEV-1</NativeSelectOption>
          <NativeSelectOption>SEV-2</NativeSelectOption>
          <NativeSelectOption>SEV-3</NativeSelectOption>
        </NativeSelect>
      </header>

      <Row className="g-4">
        <Col lg={4}>
          <aside
            className="p-4 d-flex flex-column gap-3 h-100"
            style={{ background: "var(--foreground)", color: "var(--background)", borderRadius: "var(--radius)" }}
          >
            <h2 className="h6 mb-0" style={{ color: "inherit" }}>
              Impact
            </h2>
            <p className="small mb-0" style={{ color: "inherit", opacity: 0.85 }}>
              About 18% of docs page loads are failing with 502s in eu-west. npm package installs are unaffected.
            </p>
            <dl className="small mb-0 d-flex flex-column gap-2">
              <div className="d-flex justify-content-between gap-3">
                <dt className="mb-0" style={{ opacity: 0.7 }}>
                  Affected
                </dt>
                <dd className="mb-0">Docs site</dd>
              </div>
              <div className="d-flex justify-content-between gap-3">
                <dt className="mb-0" style={{ opacity: 0.7 }}>
                  Commander
                </dt>
                <dd className="mb-0">Amara Osei</dd>
              </div>
              <div className="d-flex justify-content-between gap-3">
                <dt className="mb-0" style={{ opacity: 0.7 }}>
                  Next check
                </dt>
                <dd className="mb-0">15:30</dd>
              </div>
            </dl>
          </aside>
        </Col>

        <Col lg={8} className="d-flex flex-column gap-4">
          <form onSubmit={postUpdate} className="border p-4 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
            <Field>
              <FieldLabel htmlFor="incident-update">Post an update</FieldLabel>
              <Textarea
                id="incident-update"
                rows={3}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="What changed since the last update?"
              />
            </Field>
            <div className="d-flex justify-content-end">
              <Button type="submit" size="sm" disabled={!draft.trim()}>
                <Megaphone size={14} aria-hidden="true" />
                Publish update
              </Button>
            </div>
          </form>

          <section className="d-flex flex-column gap-0">
            <h2 className="h6 mb-3">Timeline</h2>
            <ol className="list-unstyled mb-0">
              {updates.map((item, idx) => (
                <li key={item.id} className="d-flex gap-3">
                  <div className="d-flex flex-column align-items-center">
                    <span className="border rounded-circle bg-body" style={{ width: "0.65rem", height: "0.65rem", marginTop: "0.35rem" }} />
                    {idx < updates.length - 1 && <span className="flex-grow-1 border-start" style={{ width: 1 }} />}
                  </div>
                  <div className={idx === updates.length - 1 ? "pb-0" : "pb-4"}>
                    <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                      <span className="font-monospace small">{item.time}</span>
                      <Badge variant="outline">{item.status}</Badge>
                    </div>
                    <p className="small mb-0">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </Col>
      </Row>
    </main>
  );
}
