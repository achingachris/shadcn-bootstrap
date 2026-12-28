import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

const title = {
  fontSize: "clamp(2.25rem, 4vw, 3.5rem)",
  letterSpacing: "-0.035em",
  lineHeight: 1.08,
  fontWeight: 600,
};

export default function Page() {
  return (
    <section className="d-flex min-vh-100 align-items-center px-7 py-11">
      <Row gutter={7} className="align-items-center w-100">
        <Col span={12} lg={6}>
          <div className="d-flex flex-column align-items-start gap-4">
            <h1 className="mb-0" style={title}>
              Draw the idea before the interface
            </h1>
            <p className="fg-3 mb-0" style={{ maxWidth: "32rem", fontSize: "1.0625rem", lineHeight: 1.6 }}>
              An illustration carries the right side. It is drawn in the page, so it stays sharp and follows the theme.
            </p>
            <Button size="lg" className="gap-2" asChild>
              <a href="#">
                Start sketching
                <ArrowRight />
              </a>
            </Button>
          </div>
        </Col>
        <Col span={12} lg={6}>
          <svg viewBox="0 0 480 360" role="img" aria-label="Abstract shapes suggesting a page layout" className="w-100" style={{ maxWidth: "32rem" }}>
            <rect width="480" height="360" rx="28" fill="var(--muted)" />
            <rect x="36" y="36" width="190" height="128" rx="18" fill="var(--background)" stroke="var(--border)" />
            <rect x="56" y="58" width="86" height="10" rx="5" fill="var(--foreground)" opacity="0.85" />
            <rect x="56" y="80" width="140" height="8" rx="4" fill="var(--muted-foreground)" opacity="0.55" />
            <rect x="56" y="98" width="110" height="8" rx="4" fill="var(--muted-foreground)" opacity="0.35" />
            <rect x="56" y="124" width="72" height="22" rx="11" fill="var(--foreground)" />
            <circle cx="340" cy="132" r="78" fill="var(--background)" stroke="var(--border)" />
            <circle cx="340" cy="132" r="42" fill="none" stroke="var(--foreground)" strokeWidth="10" />
            <rect x="36" y="186" width="408" height="138" rx="18" fill="var(--background)" stroke="var(--border)" />
            <rect x="58" y="210" width="120" height="86" rx="12" fill="var(--muted)" />
            <rect x="196" y="210" width="220" height="12" rx="6" fill="var(--foreground)" opacity="0.8" />
            <rect x="196" y="234" width="180" height="8" rx="4" fill="var(--muted-foreground)" opacity="0.45" />
            <rect x="196" y="252" width="150" height="8" rx="4" fill="var(--muted-foreground)" opacity="0.3" />
            <rect x="196" y="274" width="64" height="8" rx="4" fill="var(--foreground)" opacity="0.55" />
          </svg>
        </Col>
      </Row>
    </section>
  );
}
