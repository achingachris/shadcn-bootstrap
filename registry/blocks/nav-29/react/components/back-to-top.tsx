"use client";

import * as React from "react";
import { ArrowUp } from "lucide-react";

import { Button } from "@/components/ui/button";

const sections = ["Start", "Middle", "Further down", "The end"];

export function BackToTop() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main>
      {sections.map((title, index) => (
        <section key={title} className="d-flex flex-column gap-3 p-7" style={{ minHeight: "70vh" }}>
          {index === 0 ? <h1 className="h3 mb-0">{title}</h1> : <h2 className="h3 mb-0">{title}</h2>}
          <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
            Scroll down. A button appears at the end of the screen and returns you to the top.
          </p>
          <div className="bg-1 rounded-7 flex-grow-1" />
        </section>
      ))}
      {visible && (
        <Button
          size="icon-lg"
          className="position-fixed end-0 bottom-0 m-4 z-3 rounded-circle shadow-sm"
          aria-label="Back to top"
          onClick={() => {
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
          }}
        >
          <ArrowUp />
        </Button>
      )}
    </main>
  );
}
