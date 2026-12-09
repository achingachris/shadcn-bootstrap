import type { CSSProperties } from "react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";

export default function Page() {
  return (
    <section className="border-bottom">
      <Row className="g-0 align-items-stretch">
        <Col span={12} lg={6} className="lg:order-2">
          <div className="h-100" style={{ minBlockSize: "18rem" }}>
            <Image fluid src="/placeholder.svg" alt="" className="object-fit-cover w-100 h-100" style={{ minBlockSize: "18rem" }} />
          </div>
        </Col>
        <Col span={12} lg={6} className="lg:order-1">
          <div
            className="h-100 d-flex flex-column justify-content-center gap-3 p-7 md:p-11"
            style={{ background: "var(--foreground)", color: "var(--background)" }}
          >
            <p className="small mb-0 text-uppercase" style={{ letterSpacing: "0.08em", color: "inherit", opacity: 0.7 }}>
              Spring 2026
            </p>
            <h1 className="display-6 mb-0" style={{ letterSpacing: "-0.04em", color: "inherit" }}>
              Soft layers
            </h1>
            <p className="mb-0" style={{ maxWidth: "28rem", color: "inherit", opacity: 0.85 }}>
              Light knits and washed cotton for cooler mornings and long afternoons.
            </p>
            <Button
              asChild
              className="align-self-start mt-2"
              style={
                {
                  "--bs-btn-color": "var(--foreground)",
                  "--bs-btn-bg": "var(--background)",
                  "--bs-btn-border-color": "var(--background)",
                  "--bs-btn-hover-color": "var(--background)",
                  "--bs-btn-hover-bg": "transparent",
                  "--bs-btn-hover-border-color": "var(--background)",
                } as CSSProperties
              }
            >
              <a href="#">Shop the collection</a>
            </Button>
          </div>
        </Col>
      </Row>
    </section>
  );
}
