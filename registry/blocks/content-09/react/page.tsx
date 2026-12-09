"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";

import styles from "./page.module.css";

const slides = [
  { id: "1", caption: "Entrance hall after the remodel" },
  { id: "2", caption: "Reading nook under the stair" },
  { id: "3", caption: "Kitchen island from the garden door" },
  { id: "4", caption: "Studio loft with north light" },
  { id: "5", caption: "Courtyard at blue hour" },
];

export default function Page() {
  const [index, setIndex] = useState(0);
  const current = slides[index]!;
  const total = slides.length;

  function go(next: number) {
    setIndex((next + total) % total);
  }

  return (
    <section className="px-7 py-11">
      <div className="mx-auto d-flex flex-column gap-4" style={{ maxWidth: "48rem" }}>
        <header className="d-flex align-items-end justify-content-between gap-3">
          <div>
            <h1 className="h2 mb-1" style={{ letterSpacing: "-0.03em" }}>
              Project stills
            </h1>
            <p className="fg-3 mb-0">{current.caption}</p>
          </div>
          <p className="fg-3 small mb-0 font-tabular-nums" aria-live="polite">
            {index + 1} / {total}
          </p>
        </header>

        <div className={styles.stage}>
          <Image fluid src="/placeholder.svg" alt={current.caption} />
        </div>

        <div className="d-flex align-items-center justify-content-between gap-3">
          <Button type="button" variant="outline" size="icon" aria-label="Previous slide" onClick={() => go(index - 1)}>
            <ChevronLeft aria-hidden="true" />
          </Button>
          <div className={styles.thumbs} role="tablist" aria-label="Slide thumbnails">
            {slides.map((slide, slideIndex) => (
              <button
                key={slide.id}
                type="button"
                className={styles.thumb}
                role="tab"
                aria-current={slideIndex === index ? "true" : undefined}
                aria-label={`Show slide ${slideIndex + 1}: ${slide.caption}`}
                onClick={() => setIndex(slideIndex)}
              >
                <Image fluid src="/placeholder.svg" alt="" />
              </button>
            ))}
          </div>
          <Button type="button" variant="outline" size="icon" aria-label="Next slide" onClick={() => go(index + 1)}>
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
