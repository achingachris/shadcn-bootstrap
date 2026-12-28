import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

const title = {
  fontSize: "clamp(2.25rem, 4vw, 3.5rem)",
  letterSpacing: "-0.035em",
  lineHeight: 1.08,
  fontWeight: 600,
};

const snippet = `import { Button } from "@/components/ui/button"

export function Start() {
  return (
    <Button size="lg">
      Get started
    </Button>
  )
}`;

export default function Page() {
  return (
    <section className="d-flex min-vh-100 align-items-center px-7 py-11">
      <Row gutter={7} className="align-items-center w-100">
        <Col span={12} lg={6}>
          <div className="d-flex flex-column align-items-start gap-4">
            <h1 className="mb-0" style={title}>
              The promise, then the code
            </h1>
            <p className="fg-3 mb-0" style={{ maxWidth: "32rem", fontSize: "1.0625rem", lineHeight: 1.6 }}>
              A short sample beside the headline. Useful when the reader came to see how little they have to write.
            </p>
            <Button size="lg" className="gap-2" asChild>
              <a href="#">
                Copy the starter
                <ArrowRight />
              </a>
            </Button>
          </div>
        </Col>
        <Col span={12} lg={6}>
          <div className={styles.window}>
            <div className={styles.bar}>
              <span className={styles.dots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              hero.tsx
            </div>
            <pre dir="ltr" className={styles.code} role="region" aria-label="Code sample" tabIndex={0}>
              <code>{snippet}</code>
            </pre>
          </div>
        </Col>
      </Row>
    </section>
  );
}
