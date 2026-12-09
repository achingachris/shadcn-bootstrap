"use client";

import { useState } from "react";
import { Star } from "lucide-react";

import { Field, FieldLabel } from "@/components/ui/field";

import styles from "./page.module.css";

const labels: Record<number, string> = {
  0: "Not rated",
  0.5: "Poor",
  1: "Poor",
  1.5: "Fair",
  2: "Fair",
  2.5: "Good",
  3: "Good",
  3.5: "Very good",
  4: "Very good",
  4.5: "Excellent",
  5: "Excellent",
};

export default function Page() {
  const [rating, setRating] = useState(3.5);
  const [hover, setHover] = useState<number | null>(null);
  const shown = hover ?? rating;

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Rate this release
        </h1>
        <p className="fg-3 mb-0">Half stars supported. Labels update with the value.</p>
      </header>

      <Field>
        <FieldLabel id="rating-label">Your rating</FieldLabel>
        <div className={styles.stars} role="slider" aria-valuemin={0} aria-valuemax={5} aria-valuenow={rating} aria-labelledby="rating-label" tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowUp") {
              event.preventDefault();
              setRating((value) => Math.min(5, value + 0.5));
            }
            if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
              event.preventDefault();
              setRating((value) => Math.max(0, value - 0.5));
            }
          }}
          onMouseLeave={() => setHover(null)}
        >
          {[1, 2, 3, 4, 5].map((star) => {
            const fill = Math.max(0, Math.min(1, shown - (star - 1)));
            return (
              <span key={star} className={styles.starButton} aria-hidden="true">
                <Star />
                <span className={styles.fill} style={{ width: `${fill * 100}%` }}>
                  <Star fill="currentColor" />
                </span>
                <button
                  type="button"
                  className={styles.halfHit}
                  aria-label={`${star - 0.5} stars`}
                  onMouseEnter={() => setHover(star - 0.5)}
                  onFocus={() => setHover(star - 0.5)}
                  onClick={() => setRating(star - 0.5)}
                />
                <button
                  type="button"
                  className={styles.fullHit}
                  aria-label={`${star} stars`}
                  onMouseEnter={() => setHover(star)}
                  onFocus={() => setHover(star)}
                  onClick={() => setRating(star)}
                />
              </span>
            );
          })}
        </div>
        <p className="mb-0 mt-2 fw-medium" aria-live="polite">
          {shown.toFixed(1)} · {labels[shown] ?? "Custom"}
        </p>
      </Field>
    </main>
  );
}
