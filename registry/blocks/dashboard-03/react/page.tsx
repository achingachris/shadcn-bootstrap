import { TrendingDown, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Col, Row } from "@/components/ui/grid";
import { Progress } from "@/components/ui/progress";

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "74rem" }}>
      <header className="mb-5">
        <p className="fg-3 small mb-1">Key metrics</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          KPI and stat cards
        </h1>
      </header>

      <Row className="g-4">
        <Col sm={6} lg={3}>
          <article className="border p-4 h-100 d-flex flex-column justify-content-between gap-3" style={{ borderRadius: "var(--radius)" }}>
            <div className="d-flex align-items-center justify-content-between">
              <span className="fg-3 small">Monthly recurring revenue</span>
              <Badge variant="outline">
                <TrendingUp size={12} aria-hidden="true" />
                +14.2%
              </Badge>
            </div>
            <div>
              <p className="h2 mb-1" style={{ letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}>
                $128,400
              </p>
              <span className="fg-3 small">+$15,960 vs April</span>
            </div>
          </article>
        </Col>

        <Col sm={6} lg={3}>
          <article className="border p-4 h-100 d-flex flex-column justify-content-between gap-3" style={{ borderRadius: "var(--radius)" }}>
            <div className="d-flex align-items-center justify-content-between">
              <span className="fg-3 small">Weekly active teams</span>
              <span className="fg-3 small font-monospace">+8.4%</span>
            </div>
            <div className="d-flex align-items-end justify-content-between gap-3">
              <p className="h2 mb-0" style={{ letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}>
                2,418
              </p>
              <svg width="88" height="32" viewBox="0 0 88 32" role="img" aria-label="Upward 8-week trend">
                <polyline
                  fill="none"
                  stroke="var(--chart-1)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points="2,26 14,22 26,24 38,16 50,18 62,10 74,12 86,4"
                />
              </svg>
            </div>
          </article>
        </Col>

        <Col sm={6} lg={3}>
          <article className="border p-4 h-100 d-flex flex-column justify-content-between gap-3" style={{ borderRadius: "var(--radius)" }}>
            <div className="d-flex align-items-center justify-content-between">
              <span className="fg-3 small">Q2 pipeline goal</span>
              <span className="small fw-medium font-monospace">78%</span>
            </div>
            <div className="d-flex flex-column gap-2">
              <p className="h2 mb-0" style={{ letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}>
                $390k
              </p>
              <Progress value={78} aria-label="Q2 pipeline progress" />
              <span className="fg-3 small">$110k remaining to $500k target</span>
            </div>
          </article>
        </Col>

        <Col sm={6} lg={3}>
          <article
            className="p-4 h-100 d-flex flex-column justify-content-between gap-3"
            style={{
              background: "var(--foreground)",
              color: "var(--background)",
              borderRadius: "var(--radius)",
            }}
          >
            <div className="d-flex align-items-center justify-content-between">
              <span className="small" style={{ opacity: 0.72 }}>
                Net revenue retention
              </span>
              <span className="small d-inline-flex align-items-center gap-1" style={{ opacity: 0.85 }}>
                <TrendingDown size={13} aria-hidden="true" />
                -0.4 pts
              </span>
            </div>
            <div>
              <p className="h2 mb-1" style={{ color: "inherit", letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}>
                118.6%
              </p>
              <span className="small" style={{ opacity: 0.72 }}>
                Target threshold: 115.0%
              </span>
            </div>
          </article>
        </Col>
      </Row>
    </main>
  );
}
