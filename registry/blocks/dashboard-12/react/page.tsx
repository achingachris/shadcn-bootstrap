"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

type Cadence = "monthly" | "quarterly";

const summaries: Record<
  Cadence,
  {
    headline: [string, string, string][];
    tiers: [string, string, number, string][];
  }
> = {
  monthly: {
    headline: [
      ["MRR", "$128,400", "+14.2% MoM"],
      ["New business", "$21,900", "38 accounts"],
      ["Expansion", "$9,400", "14 upgrades"],
      ["Churned MRR", "$3,120", "2.4% logo churn"],
    ],
    tiers: [
      ["Enterprise", "$68,200", 53, "var(--chart-1)"],
      ["Team", "$41,800", 33, "var(--chart-2)"],
      ["Pro", "$18,400", 14, "var(--chart-3)"],
    ],
  },
  quarterly: {
    headline: [
      ["Q2 Revenue", "$374,900", "+19.6% QoQ"],
      ["New business", "$64,200", "109 accounts"],
      ["Expansion", "$28,600", "41 upgrades"],
      ["Churned MRR", "$8,940", "2.1% logo churn"],
    ],
    tiers: [
      ["Enterprise", "$204,500", 55, "var(--chart-1)"],
      ["Team", "$118,900", 32, "var(--chart-2)"],
      ["Pro", "$51,500", 13, "var(--chart-3)"],
    ],
  },
};

export default function Page() {
  const [cadence, setCadence] = useState<Cadence>("monthly");
  const current = summaries[cadence];

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "68rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p className="fg-3 small mb-1">Finance</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Revenue summary
          </h1>
        </div>
        <div className="d-inline-flex border p-1 gap-1" style={{ borderRadius: "var(--radius)" }} role="group" aria-label="Reporting period">
          <Button type="button" size="sm" variant={cadence === "monthly" ? "default" : "ghost"} aria-pressed={cadence === "monthly"} onClick={() => setCadence("monthly")}>
            Monthly
          </Button>
          <Button type="button" size="sm" variant={cadence === "quarterly" ? "default" : "ghost"} aria-pressed={cadence === "quarterly"} onClick={() => setCadence("quarterly")}>
            Quarterly
          </Button>
        </div>
      </header>

      <Row className="g-0 border-bottom">
        {current.headline.map(([label, value, note]) => (
          <Col key={label} span={6} lg={3} className="pb-4 pe-4">
            <span className="fg-3 small d-block mb-1">{label}</span>
            <strong className="h2 d-block mb-1" style={{ letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}>
              {value}
            </strong>
            <span className="fg-3 small">{note}</span>
          </Col>
        ))}
      </Row>

      <section className="d-flex flex-column gap-3" aria-label="Revenue by plan tier">
        <h2 className="h6 mb-0">Breakdown by plan tier</h2>
        <div className="d-flex overflow-hidden" style={{ height: "0.875rem", borderRadius: "var(--radius)" }}>
          {current.tiers.map(([name, , share, color]) => (
            <div key={name} style={{ width: `${share}%`, background: color }} title={`${name}: ${share}%`} />
          ))}
        </div>
        <Row className="g-3 pt-2">
          {current.tiers.map(([name, total, share, color]) => (
            <Col key={name} sm={4}>
              <div className="border p-3 d-flex align-items-center justify-content-between" style={{ borderRadius: "var(--radius)" }}>
                <span className="d-inline-flex align-items-center gap-2 small fw-medium">
                  <span style={{ width: 10, height: 10, borderRadius: 2, background: color, display: "inline-block" }} />
                  {name}
                </span>
                <span className="font-monospace small">
                  {total} <span className="fg-3">({share}%)</span>
                </span>
              </div>
            </Col>
          ))}
        </Row>
      </section>
    </main>
  );
}
