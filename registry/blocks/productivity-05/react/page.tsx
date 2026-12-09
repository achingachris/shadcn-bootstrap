"use client";

import { useMemo, useState } from "react";
import { Send } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

interface Row {
  id: string;
  project: string;
  hours: number[];
}

const seed: Row[] = [
  { id: "r1", project: "Blocks catalog", hours: [6, 5, 7, 4, 3, 0, 0] },
  { id: "r2", project: "Theme generator", hours: [1, 2, 0, 3, 2, 0, 0] },
  { id: "r3", project: "Docs coverage", hours: [1, 1, 1, 1, 2, 0, 0] },
];

export default function Page() {
  const [rows, setRows] = useState(seed);
  const [submitted, setSubmitted] = useState(false);

  const dayTotals = useMemo(
    () => days.map((_, dayIndex) => rows.reduce((sum, row) => sum + (row.hours[dayIndex] || 0), 0)),
    [rows],
  );
  const weekTotal = dayTotals.reduce((a, b) => a + b, 0);

  const setHour = (rowId: string, dayIndex: number, value: string) => {
    const next = Number(value);
    const hours = Number.isFinite(next) ? Math.max(0, Math.min(24, next)) : 0;
    setRows((prev) =>
      prev.map((row) =>
        row.id === rowId
          ? { ...row, hours: row.hours.map((h, i) => (i === dayIndex ? hours : h)) }
          : row,
      ),
    );
    setSubmitted(false);
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "78rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Week of Mar 9</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Timesheet
          </h1>
        </div>
        <div className="d-flex align-items-center gap-2">
          <Badge variant="outline">{weekTotal}h total</Badge>
          <Button
            type="button"
            size="sm"
            disabled={submitted || weekTotal === 0}
            onClick={() => setSubmitted(true)}
          >
            <Send size={14} aria-hidden="true" />
            {submitted ? "Submitted" : "Submit week"}
          </Button>
        </div>
      </header>

      <div className="border overflow-x-auto" style={{ borderRadius: "var(--radius)" }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project</TableHead>
              {days.map((day) => (
                <TableHead key={day} className="text-center" style={{ minWidth: "4.5rem" }}>
                  {day}
                </TableHead>
              ))}
              <TableHead className="text-end">Row</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => {
              const rowTotal = row.hours.reduce((a, b) => a + b, 0);
              return (
                <TableRow key={row.id}>
                  <TableCell className="fw-medium">{row.project}</TableCell>
                  {row.hours.map((hour, dayIndex) => (
                    <TableCell key={days[dayIndex]}>
                      <Input
                        type="number"
                        min={0}
                        max={24}
                        step={0.5}
                        value={hour}
                        onChange={(e) => setHour(row.id, dayIndex, e.target.value)}
                        aria-label={`${row.project} ${days[dayIndex]} hours`}
                        className="text-center"
                        style={{ width: "4.25rem", marginInline: "auto" }}
                      />
                    </TableCell>
                  ))}
                  <TableCell className="text-end font-monospace small">{rowTotal}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell className="fw-medium">Daily total</TableCell>
              {dayTotals.map((total, i) => (
                <TableCell key={days[i]} className="text-center font-monospace small">
                  {total}
                </TableCell>
              ))}
              <TableCell className="text-end font-monospace small fw-medium">{weekTotal}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>

      {submitted && (
        <p className="small mb-0 fw-medium" role="status">
          Timesheet submitted for approval.
        </p>
      )}
    </main>
  );
}
