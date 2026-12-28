import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import styles from "./page.module.css";

const title = {
  color: "white",
  fontSize: "clamp(2.5rem, 6vw, 4.25rem)",
  letterSpacing: "-0.04em",
  lineHeight: 1.02,
  fontWeight: 600,
};

export default function Page() {
  return (
    <section className={styles.hero}>
      <div className="d-flex flex-column align-items-center gap-4" style={{ maxWidth: "40rem" }}>
        <h1 className="mb-0" style={title}>
          A background that moves, slowly
        </h1>
        <p className="mb-0" style={{ color: "rgb(255 255 255 / 84%)", fontSize: "1.0625rem", lineHeight: 1.6 }}>
          The gradient drifts behind the type. When the reader prefers less motion, it holds still.
        </p>
        <div className="d-flex flex-wrap justify-content-center gap-2">
          <Button size="lg" className="gap-2" asChild>
            <a href="#">
              Get started
              <ArrowRight />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            style={{
              "--bs-btn-color": "white",
              "--bs-btn-bg": "transparent",
              "--bs-btn-border-color": "rgb(255 255 255 / 45%)",
              "--bs-btn-hover-color": "white",
              "--bs-btn-hover-bg": "rgb(255 255 255 / 14%)",
              "--bs-btn-hover-border-color": "white",
              "--bs-btn-active-color": "white",
              "--bs-btn-active-bg": "rgb(255 255 255 / 20%)",
              "--bs-btn-active-border-color": "white",
            } as React.CSSProperties}
            asChild
          >
            <a href="#">See the still version</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
