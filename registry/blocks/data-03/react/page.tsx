"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const TOTAL_ROWS = 1000;
const ROW_HEIGHT = 40;
const VIEWPORT_HEIGHT = 360;
const OVERSCAN = 4;

const statuses = ["200 OK", "201 Created", "204 No Content", "429 Throttled", "502 Bad Gateway"] as const;
const paths = ["/v2/events", "/v2/invoices", "/v2/users/sync", "/v2/webhooks/deliver", "/v2/tokens/verify"] as const;

const allRows = Array.from({ length: TOTAL_ROWS }, (_, i) => ({
  id: `EVT-${String(10000 - i)}`,
  path: paths[i % paths.length],
  status: statuses[i % 17 === 0 ? 4 : i % 11 === 0 ? 3 : i % 3],
  latency: `${24 + ((i * 37) % 210)} ms`,
  region: i % 2 === 0 ? "us-east-1" : "eu-west-1",
}));

export default function Page() {
  const [scrollTop, setScrollTop] = useState(0);

  const startIndex = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN);
  const visibleCount = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) + OVERSCAN * 2;
  const endIndex = Math.min(TOTAL_ROWS, startIndex + visibleCount);
  const slice = allRows.slice(startIndex, endIndex);

  const topPad = startIndex * ROW_HEIGHT;
  const bottomPad = (TOTAL_ROWS - endIndex) * ROW_HEIGHT;

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "68rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p className="fg-3 small mb-1">High-volume stream</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Sticky header and virtualized table
          </h1>
        </div>
        <span className="fg-3 small font-monospace">
          Rendering rows {startIndex + 1} to {endIndex} of {TOTAL_ROWS.toLocaleString("en-US")}
        </span>
      </header>

      <div
        className="border overflow-auto"
        style={{ height: `${VIEWPORT_HEIGHT + 44}px`, borderRadius: "var(--radius)" }}
        onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
        tabIndex={0}
        role="region"
        aria-label="Virtualized request log table"
      >
        {/* Not <Table>: its own scroll container would keep the header from sticking to this one. */}
        <table className="table mb-0">
          <TableHeader style={{ position: "sticky", top: 0, zIndex: 1, background: "var(--background)" }}>
            <TableRow>
              <TableHead scope="col">Event ID</TableHead>
              <TableHead scope="col">Endpoint</TableHead>
              <TableHead scope="col">Region</TableHead>
              <TableHead scope="col">Status</TableHead>
              <TableHead scope="col" className="text-end">
                Latency
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {topPad > 0 ? (
              <TableRow aria-hidden="true">
                <TableCell colSpan={5} style={{ height: `${topPad}px`, padding: 0, border: 0 }} />
              </TableRow>
            ) : null}
            {slice.map((row) => (
              <TableRow key={row.id} style={{ height: `${ROW_HEIGHT}px` }}>
                <TableCell className="font-monospace small fw-medium">{row.id}</TableCell>
                <TableCell className="font-monospace small">{row.path}</TableCell>
                <TableCell className="font-monospace small fg-3">{row.region}</TableCell>
                <TableCell>
                  <Badge variant={row.status.startsWith("5") ? "destructive" : row.status.startsWith("4") ? "default" : "outline"}>
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-end font-monospace small">{row.latency}</TableCell>
              </TableRow>
            ))}
            {bottomPad > 0 ? (
              <TableRow aria-hidden="true">
                <TableCell colSpan={5} style={{ height: `${bottomPad}px`, padding: 0, border: 0 }} />
              </TableRow>
            ) : null}
          </TableBody>
        </table>
      </div>
    </main>
  );
}
