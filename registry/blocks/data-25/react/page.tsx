"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Chip } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";

type Level = "All" | "INFO" | "WARN" | "ERROR";

const entries = [
  { id: "l1", ts: "12:41:02.114", level: "INFO" as const, service: "edge-proxy", message: "TLS handshake completed", payload: { region: "eu-west-1", protocol: "h3", ms: 14 } },
  { id: "l2", ts: "12:41:03.890", level: "WARN" as const, service: "webhook-worker", message: "Retry scheduled after 429 from target", payload: { attempt: 2, tenant: "org_northwind", backoffMs: 4000 } },
  { id: "l3", ts: "12:41:05.004", level: "ERROR" as const, service: "billing-sync", message: "Stripe webhook signature mismatch", payload: { eventId: "evt_91x8a", status: 400, secretVersion: "v3" } },
  { id: "l4", ts: "12:41:06.422", level: "INFO" as const, service: "auth-gateway", message: "SCIM directory delta synced", payload: { added: 3, updated: 1, removed: 0 } },
];

export default function Page() {
  const [level, setLevel] = useState<Level>("All");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>("l3");

  const visible = entries.filter(
    (entry) =>
      (level === "All" || entry.level === level) &&
      (entry.message.toLowerCase().includes(query.toLowerCase()) || entry.service.toLowerCase().includes(query.toLowerCase())),
  );

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "70rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Production stream</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Logs viewer
          </h1>
        </div>
        <div className="d-flex flex-wrap align-items-center gap-2">
          <InputGroup style={{ width: "15rem" }}>
            <InputGroupAddon>
              <Search size={14} aria-hidden="true" />
            </InputGroupAddon>
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter logs..." aria-label="Filter logs" />
          </InputGroup>
          {(["All", "INFO", "WARN", "ERROR"] as Level[]).map((lvl) => (
            <Chip key={lvl} variant="outline" pressed={level === lvl} onPressedChange={() => setLevel(lvl)}>
              {lvl}
            </Chip>
          ))}
        </div>
      </header>

      <div className="border font-monospace small" style={{ borderRadius: "var(--radius)" }}>
        {visible.map((entry, idx) => {
          const open = openId === entry.id;
          return (
            <div key={entry.id} className={idx > 0 ? "border-top" : ""}>
              <button
                type="button"
                onClick={() => setOpenId(open ? null : entry.id)}
                aria-expanded={open}
                className="w-100 text-start border-0 bg-transparent px-3 py-2 d-flex flex-wrap align-items-center gap-3"
                style={{ cursor: "pointer" }}
              >
                {open ? <ChevronDown size={14} aria-hidden="true" /> : <ChevronRight size={14} aria-hidden="true" />}
                <span className="fg-3">{entry.ts}</span>
                <Badge variant={entry.level === "ERROR" ? "destructive" : entry.level === "WARN" ? "default" : "outline"}>{entry.level}</Badge>
                <span className="fg-3">{entry.service}</span>
                <span className="fg-body">{entry.message}</span>
              </button>
              {open ? (
                <pre dir="ltr" className="m-0 px-4 py-3 bg-1 border-top overflow-x-auto" style={{ fontSize: "0.78rem" }}>
                  {JSON.stringify(entry.payload, null, 2)}
                </pre>
              ) : null}
            </div>
          );
        })}
      </div>
    </main>
  );
}
