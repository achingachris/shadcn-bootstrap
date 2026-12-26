import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

const title = {
  fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
  letterSpacing: "-0.04em",
  lineHeight: 1.05,
  fontWeight: 600,
};

const stats = [
  { label: "Open", value: "12" },
  { label: "In review", value: "4" },
  { label: "Shipped", value: "28" },
];

export default function Page() {
  return (
    <section className="d-flex min-vh-100 flex-column align-items-center justify-content-center gap-5 px-7 py-11 text-center">
      <div className="d-flex flex-column align-items-center gap-4" style={{ maxWidth: "40rem" }}>
        <Badge variant="outline">The product, first</Badge>
        <h1 className="mb-0" style={title}>
          Show the app before you explain it
        </h1>
        <p className="fg-3 mb-0" style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}>
          A framed screenshot under the claim. Replace the frame with a real capture when you have one.
        </p>
        <div className="d-flex flex-wrap justify-content-center gap-2">
          <Button size="lg" className="gap-2" asChild>
            <a href="#">
              Open the app
              <ArrowRight />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#">Watch a tour</a>
          </Button>
        </div>
      </div>
      <div className={styles.window} style={{ width: "min(100%, 44rem)", textAlign: "start" }}>
        <div className={styles.chrome}>
          <span className={styles.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className={styles.url}>app.acme.com/overview</span>
        </div>
        <div className="d-flex flex-column gap-4 p-4">
          <div className="d-flex align-items-center justify-content-between gap-3">
            <div>
              <p className="fw-medium mb-0">Website redesign</p>
              <p className="fg-3 small mb-0">Updated this morning by Amina</p>
            </div>
            <Badge variant="secondary">On track</Badge>
          </div>
          <Row gutter={3}>
            {stats.map((stat) => (
              <Col key={stat.label} span={4}>
                <div className="rounded-6 border p-3">
                  <p className="fg-3 small mb-1">{stat.label}</p>
                  <p className="h4 mb-0">{stat.value}</p>
                </div>
              </Col>
            ))}
          </Row>
          <div className="bg-1 rounded-6" style={{ height: "7rem" }} />
        </div>
      </div>
    </section>
  );
}
