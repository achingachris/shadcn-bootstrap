import type { CSSProperties } from "react";
import { ArrowUpRight, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

const onInverted: CSSProperties = {
  "--bs-btn-color": "var(--foreground)",
  "--bs-btn-bg": "var(--background)",
  "--bs-btn-border-color": "var(--background)",
  "--bs-btn-hover-color": "var(--foreground)",
  "--bs-btn-hover-bg": "var(--background)",
  "--bs-btn-hover-border-color": "var(--background)",
} as CSSProperties;

const reports = [
  { period: "May 2026", briefs: "42", approvals: "39", turnaround: "4.2h" },
  { period: "April 2026", briefs: "38", approvals: "36", turnaround: "4.9h" },
  { period: "March 2026", briefs: "31", approvals: "30", turnaround: "5.4h" },
];

export default function Page() {
  return (
    <div className="min-vh-100 bg-1">
      <div style={{ background: "var(--foreground)", color: "var(--background)" }} className="pb-11">
        <header className="px-4 md:px-7 py-3 border-bottom" style={{ borderColor: "color-mix(in oklch, var(--background) 18%, transparent)" }}>
          <div className="mx-auto d-flex flex-wrap align-items-center justify-content-between gap-3" style={{ maxWidth: "66rem" }}>
            <div className="d-flex align-items-center gap-4 small">
              <span className="fw-semibold">Acme</span>
              <a href="#" style={{ color: "inherit", opacity: 0.78 }} className="text-decoration-none">
                Overview
              </a>
              <a href="#" style={{ color: "inherit" }} className="text-decoration-none fw-medium">
                Reports
              </a>
              <a href="#" style={{ color: "inherit", opacity: 0.78 }} className="text-decoration-none">
                Team
              </a>
            </div>
            <Button type="button" size="sm" style={onInverted}>
              <Download size={14} aria-hidden="true" />
              Export CSV
            </Button>
          </div>
        </header>

        <div className="px-4 md:px-7 pt-6 pb-4 mx-auto" style={{ maxWidth: "66rem" }}>
          <p className="small mb-1" style={{ opacity: 0.7 }}>
            Stacked shell · Quarterly review
          </p>
          <h1 className="h2 mb-0" style={{ color: "inherit", letterSpacing: "-0.04em" }}>
            Review throughput
          </h1>
        </div>
      </div>

      <main className="px-4 md:px-7 pb-7 mx-auto" style={{ maxWidth: "66rem", marginTop: "-3rem" }}>
        <div className="bg-body border p-5 md:p-6" style={{ borderRadius: "calc(var(--radius) + 6px)" }}>
          <Row gutter={4} className="mb-5">
            {reports.map((item) => (
              <Col key={item.period} span={12} md={4}>
                <article className="border-top pt-3 d-flex flex-column gap-2">
                  <div className="d-flex align-items-center justify-content-between">
                    <span className="fg-3 small">{item.period}</span>
                    <ArrowUpRight size={14} className="fg-3" aria-hidden="true" />
                  </div>
                  <p className="h2 mb-0" style={{ fontVariantNumeric: "tabular-nums", letterSpacing: "-0.04em" }}>
                    {item.approvals}/{item.briefs}
                  </p>
                  <p className="fg-3 small mb-0">Median sign-off: {item.turnaround}</p>
                </article>
              </Col>
            ))}
          </Row>
          <p className="fg-3 small mb-0 border-top pt-3">
            The inverted header band creates clear vertical separation while the overlapping content sheet keeps the focus on metrics.
          </p>
        </div>
      </main>
    </div>
  );
}
