"use client";

import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";

import styles from "./page.module.css";

const title = {
  color: "white",
  fontSize: "clamp(2.5rem, 6vw, 4rem)",
  letterSpacing: "-0.04em",
  lineHeight: 1.05,
  fontWeight: 600,
};

export default function Page() {
  const backdrop = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onScroll = () => {
      const node = backdrop.current;
      if (!node) return;
      node.style.transform = media.matches ? "none" : `translate3d(0, ${window.scrollY * 0.35}px, 0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div>
      <section className={styles.hero}>
        <div ref={backdrop} className={styles.backdrop} aria-hidden="true" />
        <div className="position-relative d-flex flex-column align-items-start gap-4 p-7" style={{ maxWidth: "40rem" }}>
          <h1 className="mb-0" style={title}>
            The picture stays as the page moves
          </h1>
          <p className="mb-0" style={{ color: "rgb(255 255 255 / 84%)", fontSize: "1.0625rem" }}>
            Scroll this preview. The background lags behind the words. Reduced motion keeps it fixed.
          </p>
          <Button size="lg" asChild>
            <a href="#">Keep reading</a>
          </Button>
        </div>
      </section>
      <main className="d-flex flex-column gap-3 p-7" style={{ minHeight: "90vh" }}>
        <h2 className="h4 mb-0">Further down the page</h2>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          The rest of the page is ordinary. The photograph only behaves differently while it is still in view.
        </p>
        <div className="bg-1 rounded-7 flex-grow-1" />
      </main>
    </div>
  );
}
