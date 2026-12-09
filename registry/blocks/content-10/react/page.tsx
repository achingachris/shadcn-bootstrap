"use client";

import { useState, type CSSProperties } from "react";
import { Image } from "@/components/ui/image";

import styles from "./page.module.css";

export default function Page() {
  const [reveal, setReveal] = useState(50);

  return (
    <section className="px-7 py-11">
      <div className="mx-auto d-flex flex-column gap-4" style={{ maxWidth: "48rem" }}>
        <header>
          <h1 className="h2 mb-2" style={{ letterSpacing: "-0.03em" }}>
            Before and after
          </h1>
          <p className="fg-3 mb-0">
            Drag the handle to compare the two frames. Labels stay fixed so the cut never hides which side is which.
          </p>
        </header>

        <div
          className={styles.frame}
          style={{ "--reveal": `${reveal}%` } as CSSProperties}
        >
          <div className={styles.layer} aria-hidden={reveal === 100}>
            <Image fluid src="/placeholder.svg" alt="Before: the storefront with the old signage" />
          </div>
          <div className={`${styles.layer} ${styles.after}`} aria-hidden={reveal === 0}>
            <Image fluid src="/placeholder.svg" alt="After: the storefront with the new facade" />
          </div>
          <span className={`${styles.label} ${styles.labelBefore}`}>Before</span>
          <span className={`${styles.label} ${styles.labelAfter}`}>After</span>
          <div className={styles.handle} aria-hidden="true" />
          <input
            className={styles.range}
            type="range"
            min={0}
            max={100}
            value={reveal}
            aria-label="Compare before and after"
            aria-valuetext={`${reveal}% after revealed`}
            onChange={(event) => setReveal(event.target.valueAsNumber)}
          />
        </div>
      </div>
    </section>
  );
}
