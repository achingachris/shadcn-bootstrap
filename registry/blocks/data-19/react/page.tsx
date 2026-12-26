"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const milestones = [
  { name: "Bootstrap 6 token bridge", owner: "Design Systems", start: 0, span: 3, status: "Done" },
  { name: "App Shell & Dashboard blocks", owner: "Core UI", start: 2, span: 4, status: "In progress" },
  { name: "CLI for monorepos", owner: "Tooling", start: 4, span: 4, status: "In progress" },
  { name: "Enterprise audit exports", owner: "Security", start: 6, span: 3, status: "Planned" },
  { name: "v1.0 stable release", owner: "Release", start: 9, span: 3, status: "Planned" },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function Page() {
  const [half, setHalf] = useState<"full" | "h1" | "h2">("full");
  const startCol = half === "h2" ? 6 : 0;
  const colCount = half === "full" ? 12 : 6;
  const visibleMonths = months.slice(startCol, startCol + colCount);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "74rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">2026 Delivery plan</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Gantt roadmap
          </h1>
        </div>
        <div className="d-inline-flex border p-1 gap-1" style={{ borderRadius: "var(--radius)" }} role="group" aria-label="Timeframe zoom">
          <Button type="button" size="sm" variant={half === "full" ? "default" : "ghost"} aria-pressed={half === "full"} onClick={() => setHalf("full")}>
            Full year
          </Button>
          <Button type="button" size="sm" variant={half === "h1" ? "default" : "ghost"} aria-pressed={half === "h1"} onClick={() => setHalf("h1")}>
            H1
          </Button>
          <Button type="button" size="sm" variant={half === "h2" ? "default" : "ghost"} aria-pressed={half === "h2"} onClick={() => setHalf("h2")}>
            H2
          </Button>
        </div>
      </header>

      <div className="border overflow-x-auto" role="region" aria-label="Roadmap" tabIndex={0} style={{ borderRadius: "var(--radius)" }}>
        <div style={{ minWidth: "46rem" }}>
          <div className="d-flex border-bottom bg-1 small fg-3 fw-medium">
            <div className="p-3 border-end" style={{ width: "16rem", flexShrink: 0 }}>
              Initiative
            </div>
            <div className="flex-fill" style={{ display: "grid", gridTemplateColumns: `repeat(${colCount}, 1fr)` }}>
              {visibleMonths.map((month) => (
                <div key={month} className="p-3 text-center border-end font-monospace">
                  {month}
                </div>
              ))}
            </div>
          </div>

          {milestones.map((item) => {
            const barStart = Math.max(item.start, startCol);
            const barEnd = Math.min(item.start + item.span, startCol + colCount);
            const visible = barEnd > barStart;
            const leftPct = ((barStart - startCol) / colCount) * 100;
            const widthPct = ((barEnd - barStart) / colCount) * 100;

            return (
              <div key={item.name} className="d-flex border-bottom align-items-center">
                <div className="p-3 border-end" style={{ width: "16rem", flexShrink: 0 }}>
                  <span className="fw-medium small d-block">{item.name}</span>
                  <span className="fg-3" style={{ fontSize: "0.75rem" }}>
                    {item.owner}
                  </span>
                </div>
                <div className="flex-fill position-relative px-2" style={{ height: "3.25rem" }}>
                  {visible ? (
                    <div
                      className="position-absolute d-flex align-items-center justify-content-between px-2 small"
                      style={{
                        top: "0.75rem",
                        height: "1.75rem",
                        insetInlineStart: `${leftPct}%`,
                        width: `${widthPct}%`,
                        borderRadius: "var(--radius)",
                        background:
                          item.status === "Done"
                            ? "var(--chart-2)"
                            : item.status === "In progress"
                              ? "var(--foreground)"
                              : "var(--muted)",
                        color:
                          item.status === "Done"
                            ? "oklch(0.145 0 0)"
                            : item.status === "In progress"
                              ? "var(--background)"
                              : "var(--foreground)",
                      }}
                    >
                      <span className="text-truncate fw-medium" style={{ fontSize: "0.75rem" }}>
                        {item.status}
                      </span>
                    </div>
                  ) : (
                    <span className="fg-3 small d-flex align-items-center h-100">Outside window</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <footer className="d-flex flex-wrap gap-2 small">
        <Badge variant="secondary">Done</Badge>
        <Badge variant="default">In progress</Badge>
        <Badge variant="outline">Planned</Badge>
      </footer>
    </main>
  );
}
