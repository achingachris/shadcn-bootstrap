"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const eventOptions = [
  { id: "member.invited", label: "member.invited" },
  { id: "member.removed", label: "member.removed" },
  { id: "invoice.paid", label: "invoice.paid" },
  { id: "invoice.failed", label: "invoice.failed" },
  { id: "flag.updated", label: "flag.updated" },
];

const deliveries = [
  { id: "d1", event: "invoice.paid", status: 200, time: "Mar 18, 14:02", latency: "182 ms" },
  { id: "d2", event: "member.invited", status: 200, time: "Mar 18, 11:40", latency: "96 ms" },
  { id: "d3", event: "flag.updated", status: 500, time: "Mar 17, 22:11", latency: "2.1 s" },
  { id: "d4", event: "invoice.failed", status: 200, time: "Mar 17, 09:04", latency: "140 ms" },
];

export default function Page() {
  const [url, setUrl] = useState("https://hooks.northwind.com/sb");
  const [selected, setSelected] = useState<string[]>(["member.invited", "invoice.paid", "invoice.failed"]);
  const [saved, setSaved] = useState(false);

  const toggleEvent = (id: string, next: boolean) => {
    setSelected((prev) => (next ? [...prev, id] : prev.filter((item) => item !== id)));
    setSaved(false);
  };

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "48rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Webhooks
        </h1>
        <p className="fg-3 mb-0">Endpoint URL, subscribed events, and recent delivery attempts.</p>
      </header>

      <section className="d-flex flex-column gap-4">
        <Field>
          <FieldLabel htmlFor="hook-url">Endpoint URL</FieldLabel>
          <Input
            id="hook-url"
            type="url"
            value={url}
            onChange={(event) => {
              setUrl(event.target.value);
              setSaved(false);
            }}
            className="font-monospace"
          />
        </Field>

        <div>
          <p className="fw-medium small mb-3">Events</p>
          <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
            {eventOptions.map((event) => (
              <li key={event.id} className="d-flex align-items-center gap-3">
                <Checkbox
                  id={`evt-${event.id}`}
                  checked={selected.includes(event.id)}
                  onCheckedChange={(checked) => toggleEvent(event.id, checked)}
                />
                <label htmlFor={`evt-${event.id}`} className="font-monospace small mb-0">
                  {event.label}
                </label>
              </li>
            ))}
          </ul>
        </div>

        <div className="d-flex align-items-center gap-3">
          <Button type="button" onClick={() => setSaved(true)}>
            Save endpoint
          </Button>
          <Button type="button" variant="outline">
            Send test event
          </Button>
          {saved ? (
            <span role="status" className="fg-3 small">
              Endpoint saved.
            </span>
          ) : null}
        </div>
      </section>

      <section className="d-flex flex-column gap-3">
        <h2 className="h4 mb-0">Delivery log</h2>
        <div className="border" style={{ borderRadius: "var(--radius)" }}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Event</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Time</TableHead>
                <TableHead className="text-end">Latency</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {deliveries.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-monospace small">{row.event}</TableCell>
                  <TableCell>
                    <Badge variant={row.status >= 400 ? "destructive" : "outline"}>{row.status}</Badge>
                  </TableCell>
                  <TableCell className="small fg-3">{row.time}</TableCell>
                  <TableCell className="text-end small font-monospace">{row.latency}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </main>
  );
}
