import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

const highlights = [
  ["01", "Name your workspace", "Pick a clean URL and default role for people who join."],
  ["02", "Bring one active project", "Start with a single draft instead of migrating everything at once."],
  ["03", "Set your Friday summary", "Choose who receives the weekly wrap-up and when it sends."],
];

export default function Page() {
  return (
    <main className="min-vh-100 d-flex">
      <Row gutter={0} className="w-100 flex-grow-1">
        <Col span={12} lg={6} className="d-flex flex-column justify-content-between p-7 lg:p-11">
          <div className="d-flex align-items-center justify-content-between">
            <span className="fw-semibold">Acme</span>
            <a href="#" className="fg-3 small text-decoration-none">
              Skip to workspace
            </a>
          </div>

          <div className="my-5 d-flex flex-column gap-4" style={{ maxWidth: "30rem" }}>
            <div>
              <p className="fg-3 small mb-2">Welcome aboard</p>
              <h1
                className="mb-3"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 3.75rem)",
                  letterSpacing: "-0.05em",
                  lineHeight: 0.96,
                }}
              >
                Good to have you, Amina.
              </h1>
              <p className="fg-3 mb-0" style={{ fontSize: "1.0625rem", lineHeight: 1.55 }}>
                Three quick steps will tailor Northwind to how your team writes, reviews, and ships. You can skip any
                step and change it later.
              </p>
            </div>

            <ol className="list-unstyled d-flex flex-column gap-3 mb-0">
              {highlights.map(([num, title, body]) => (
                <li key={num} className="d-flex gap-3 border-top pt-3">
                  <span className="fg-3 small" style={{ width: "2rem", fontVariantNumeric: "tabular-nums" }}>
                    {num}
                  </span>
                  <div>
                    <p className="mb-1 fw-medium">{title}</p>
                    <p className="fg-3 small mb-0">{body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="d-flex flex-wrap align-items-center gap-3 pt-2">
              <Button asChild>
                <a href="#">
                  Start setup
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </Button>
              <Button variant="ghost" asChild>
                <a href="#">Explore an empty workspace</a>
              </Button>
            </div>
          </div>

          <p className="fg-3 small mb-0">Takes about 2 minutes.</p>
        </Col>

        <Col
          span={12}
          lg={6}
          className="d-flex flex-column justify-content-between p-7 lg:p-11"
          style={{ background: "var(--foreground)", color: "var(--background)" }}
        >
          <p className="small mb-0" style={{ opacity: 0.72 }}>
            Preview · Friday summary
          </p>

          <div
            className="my-5 p-5 d-flex flex-column gap-4"
            style={{
              border: "1px solid color-mix(in oklch, var(--background) 20%, transparent)",
              borderRadius: "calc(var(--radius) + 6px)",
            }}
          >
            <div className="d-flex align-items-center justify-content-between border-bottom pb-3" style={{ borderColor: "color-mix(in oklch, var(--background) 20%, transparent)" }}>
              <span className="fw-medium">Northwind · Week 49</span>
              <span className="small" style={{ opacity: 0.7, fontVariantNumeric: "tabular-nums" }}>
                3 shipped
              </span>
            </div>
            <div className="d-flex flex-column gap-3 small">
              <div>
                <p className="mb-1 fw-medium">Billing portal refresh</p>
                <p className="mb-0" style={{ opacity: 0.72 }}>
                  Signed off by Samir Rahman. Live for annual accounts.
                </p>
              </div>
              <div>
                <p className="mb-1 fw-medium">Guest review links</p>
                <p className="mb-0" style={{ opacity: 0.72 }}>
                  Scoped to a single brief with automatic 14-day expiry.
                </p>
              </div>
            </div>
            <dl className="d-flex gap-5 mb-0 pt-2">
              <div>
                <dt className="small fw-normal" style={{ opacity: 0.65 }}>
                  Open threads
                </dt>
                <dd className="mb-0 fw-semibold" style={{ fontSize: "1.75rem", fontVariantNumeric: "tabular-nums" }}>
                  04
                </dd>
              </div>
              <div>
                <dt className="small fw-normal" style={{ opacity: 0.65 }}>
                  Decisions logged
                </dt>
                <dd className="mb-0 fw-semibold" style={{ fontSize: "1.75rem", fontVariantNumeric: "tabular-nums" }}>
                  19
                </dd>
              </div>
            </dl>
          </div>

          <p className="small mb-0" style={{ opacity: 0.65 }}>
            Every decision stays attached to the work that prompted it.
          </p>
        </Col>
      </Row>
    </main>
  );
}
