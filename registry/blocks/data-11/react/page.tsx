"use client";

import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const integrations = [
  { name: "GitHub Actions", category: "CI/CD", status: "Connected", events: 14200, note: "Triggers preview builds and status checks on every PR." },
  { name: "Linear", category: "Issues", status: "Connected", events: 3840, note: "Bi-directional sync for release issues and customer tickets." },
  { name: "Stripe Billing", category: "Payments", status: "Connected", events: 9120, note: "Streams subscription invoices and seat overage webhooks." },
  { name: "Datadog", category: "Observability", status: "Available", events: 0, note: "Forwards edge latency traces and 5xx spike alerts." },
];

export default function Page() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"name" | "events">("events");

  const visible = integrations
    .filter((i) => i.name.toLowerCase().includes(query.toLowerCase()) || i.category.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (sort === "events" ? b.events - a.events : a.name.localeCompare(b.name)));

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "60rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Integrations</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Card list
          </h1>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <InputGroup style={{ width: "15rem" }}>
            <InputGroupAddon>
              <Search size={14} aria-hidden="true" />
            </InputGroupAddon>
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." aria-label="Search integrations" />
          </InputGroup>
          <NativeSelect value={sort} onChange={(e) => setSort(e.target.value as "name" | "events")} aria-label="Sort integrations" style={{ width: "10rem" }}>
            <NativeSelectOption value="events">Most active</NativeSelectOption>
            <NativeSelectOption value="name">Alphabetical</NativeSelectOption>
          </NativeSelect>
        </div>
      </header>

      <div className="d-flex flex-column gap-3">
        {visible.map((item) => (
          <article
            key={item.name}
            className="border p-4 d-flex flex-wrap align-items-center justify-content-between gap-3"
            style={{ borderRadius: "var(--radius)" }}
          >
            <div style={{ maxWidth: "36rem" }}>
              <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                <h2 className="h6 mb-0">{item.name}</h2>
                <Badge variant="outline">{item.category}</Badge>
                <Badge variant={item.status === "Connected" ? "secondary" : "default"}>{item.status}</Badge>
              </div>
              <p className="fg-3 small mb-0">{item.note}</p>
            </div>
            <div className="d-flex align-items-center gap-4">
              <div className="text-end">
                <span className="font-monospace small fw-medium d-block">{item.events.toLocaleString("en-US")}</span>
                <span className="fg-3" style={{ fontSize: "0.75rem" }}>
                  events / 30d
                </span>
              </div>
              <Button size="sm" variant="outline" className="d-inline-flex align-items-center gap-1" asChild>
                <a href="#">
                  Configure
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </Button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
