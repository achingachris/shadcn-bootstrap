"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const records = [
  { region: "North America", plan: "Enterprise", q1: 120, q2: 145, q3: 160 },
  { region: "North America", plan: "Team", q1: 64, q2: 72, q3: 80 },
  { region: "Europe", plan: "Enterprise", q1: 92, q2: 108, q3: 118 },
  { region: "Europe", plan: "Team", q1: 51, q2: 59, q3: 66 },
  { region: "Asia-Pacific", plan: "Enterprise", q1: 48, q2: 61, q3: 74 },
  { region: "Asia-Pacific", plan: "Team", q1: 33, q2: 40, q3: 49 },
];

export default function Page() {
  const [groupBy, setGroupBy] = useState<"region" | "plan">("region");

  const keys = Array.from(new Set(records.map((r) => r[groupBy])));
  const grouped = keys.map((key) => {
    const items = records.filter((r) => r[groupBy] === key);
    const q1 = items.reduce((s, r) => s + r.q1, 0);
    const q2 = items.reduce((s, r) => s + r.q2, 0);
    const q3 = items.reduce((s, r) => s + r.q3, 0);
    return { key, q1, q2, q3, total: q1 + q2 + q3 };
  });

  const totals = grouped.reduce(
    (acc, g) => ({ q1: acc.q1 + g.q1, q2: acc.q2 + g.q2, q3: acc.q3 + g.q3, total: acc.total + g.total }),
    { q1: 0, q2: 0, q3: 0, total: 0 },
  );

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "62rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">ARR bookings ($k)</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Pivot table
          </h1>
        </div>
        <div className="d-inline-flex border p-1 gap-1" style={{ borderRadius: "var(--radius)" }} role="group" aria-label="Group rows by">
          <Button type="button" size="sm" variant={groupBy === "region" ? "default" : "ghost"} aria-pressed={groupBy === "region"} onClick={() => setGroupBy("region")}>
            Group by region
          </Button>
          <Button type="button" size="sm" variant={groupBy === "plan" ? "default" : "ghost"} aria-pressed={groupBy === "plan"} onClick={() => setGroupBy("plan")}>
            Group by plan
          </Button>
        </div>
      </header>

      <div className="border" style={{ borderRadius: "var(--radius)" }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{groupBy === "region" ? "Region" : "Plan tier"}</TableHead>
              <TableHead className="text-end">Q1</TableHead>
              <TableHead className="text-end">Q2</TableHead>
              <TableHead className="text-end">Q3</TableHead>
              <TableHead className="text-end">Row total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {grouped.map((row) => (
              <TableRow key={row.key}>
                <TableCell className="fw-medium">{row.key}</TableCell>
                <TableCell className="text-end font-monospace">${row.q1}k</TableCell>
                <TableCell className="text-end font-monospace">${row.q2}k</TableCell>
                <TableCell className="text-end font-monospace">${row.q3}k</TableCell>
                <TableCell className="text-end font-monospace fw-semibold">${row.total}k</TableCell>
              </TableRow>
            ))}
            <TableRow className="bg-1 fw-semibold">
              <TableCell>Grand total</TableCell>
              <TableCell className="text-end font-monospace">${totals.q1}k</TableCell>
              <TableCell className="text-end font-monospace">${totals.q2}k</TableCell>
              <TableCell className="text-end font-monospace">${totals.q3}k</TableCell>
              <TableCell className="text-end font-monospace">${totals.total.toLocaleString("en-US")}k</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
