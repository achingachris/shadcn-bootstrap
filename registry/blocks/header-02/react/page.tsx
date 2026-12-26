import { ArrowRight, Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

const title = {
  fontSize: "clamp(2.25rem, 4vw, 3.5rem)",
  letterSpacing: "-0.035em",
  lineHeight: 1.08,
  fontWeight: 600,
};

const points = [
  { title: "Shared projects", body: "One list for the team, without a second tool to keep in step." },
  { title: "Notes on the work", body: "The decision stays attached to the task it belongs to." },
  { title: "A weekly review", body: "Friday writes itself from what actually shipped." },
];

export default function Page() {
  return (
    <section className="d-flex min-vh-100 align-items-center px-7 py-11">
      <Row gutter={7} className="align-items-center w-100">
        <Col span={12} lg={6}>
          <div className="d-flex flex-column align-items-start gap-4">
            <Badge variant="outline">For product teams</Badge>
            <h1 className="mb-0" style={title}>
              A workspace that stays out of the way
            </h1>
            <p className="fg-3 mb-0" style={{ maxWidth: "32rem", fontSize: "1.0625rem", lineHeight: 1.6 }}>
              The claim sits on the left. The proof sits beside it, so the page can be scanned in one glance.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Button size="lg" className="gap-2" asChild>
                <a href="#">
                  Start a project
                  <ArrowRight />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#">See a sample</a>
              </Button>
            </div>
          </div>
        </Col>
        <Col span={12} lg={6}>
          <ul className="d-flex flex-column gap-3 list-unstyled mb-0">
            {points.map((point) => (
              <li key={point.title} className="d-flex gap-3 rounded-6 border p-4">
                <span className="d-inline-flex align-items-center justify-content-center rounded-circle border flex-shrink-0" style={{ width: "2rem", height: "2rem" }}>
                  <Check size={16} />
                </span>
                <span>
                  <span className="d-block fw-medium">{point.title}</span>
                  <span className="d-block fg-3 mt-1">{point.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </Col>
      </Row>
    </section>
  );
}
