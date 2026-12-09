import { ArrowLeft, Download, Share2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";

const timeline = [
  { label: "Initiated", detail: "Mar 4 · 09:12", done: true },
  { label: "Authorized", detail: "Mar 4 · 09:12", done: true },
  { label: "Settled", detail: "Mar 4 · 09:14", done: true },
  { label: "Receipt ready", detail: "Mar 4 · 09:14", done: true },
];

const receipt = [
  ["Merchant", "Harbor Coffee"],
  ["Category", "Food and drink"],
  ["Method", "Visa ···9021"],
  ["Reference", "TX-8842-19"],
  ["Location", "Nairobi, KE"],
];

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "52rem" }}>
      <div className="mb-4">
        <Button type="button" variant="ghost" size="sm" asChild>
          <a href="#">
            <ArrowLeft size={14} aria-hidden="true" />
            Back to activity
          </a>
        </Button>
      </div>

      <Row gutter={5}>
        <Col span={12} lg={5}>
          <div className="d-flex flex-column gap-3 mb-4">
            <Badge className="align-self-start theme-success">Settled</Badge>
            <div>
              <p className="fg-3 small mb-1">Payment</p>
              <h1
                className="mb-0 fw-semibold"
                style={{
                  fontSize: "clamp(2rem, 5vw, 2.75rem)",
                  letterSpacing: "-0.05em",
                  fontVariantNumeric: "tabular-nums",
                  lineHeight: 1,
                }}
              >
                -$6.40
              </h1>
            </div>
            <p className="mb-0">Harbor Coffee · Card ending 9021</p>
          </div>

          <div className="d-flex flex-wrap gap-2 mb-5">
            <Button type="button" size="sm">
              <Download size={14} aria-hidden="true" />
              Download receipt
            </Button>
            <Button type="button" size="sm" variant="outline">
              <Share2 size={14} aria-hidden="true" />
              Share
            </Button>
          </div>

          <h2 className="h6 mb-3">Status</h2>
          <ol className="list-unstyled mb-0">
            {timeline.map((step, index) => (
              <li key={step.label} className="d-flex gap-3">
                <div className="d-flex flex-column align-items-center">
                  <span
                    className="rounded-3 flex-shrink-0"
                    style={{
                      width: "0.65rem",
                      height: "0.65rem",
                      marginTop: "0.35rem",
                      background: step.done ? "var(--foreground)" : "var(--border)",
                    }}
                    aria-hidden="true"
                  />
                  {index < timeline.length - 1 ? (
                    <span
                      className="flex-grow-1"
                      style={{
                        width: "1px",
                        minHeight: "1.5rem",
                        background: "var(--border)",
                      }}
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <div className={index < timeline.length - 1 ? "pb-3" : ""}>
                  <p className="mb-0 fw-medium">{step.label}</p>
                  <p className="fg-3 small mb-0">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Col>

        <Col span={12} lg={7}>
          <Card>
            <CardHeader>
              <CardTitle>Receipt</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="mb-0">
                {receipt.map(([label, value], index) => (
                  <div key={label}>
                    {index > 0 ? <Separator className="my-3" /> : null}
                    <div className="d-flex justify-content-between gap-3">
                      <dt className="fg-3 mb-0">{label}</dt>
                      <dd className="mb-0 text-end fw-medium">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </Col>
      </Row>
    </main>
  );
}
