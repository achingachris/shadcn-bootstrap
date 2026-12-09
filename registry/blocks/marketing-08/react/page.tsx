"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

export default function Page() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="px-7 py-11">
      <Row gutter={5} className="align-items-stretch">
        <Col span={12} lg={7}>
          <div className={styles.stage} data-playing={playing ? "" : undefined}>
            <div className={styles.poster} />
            <button
              type="button"
              className={styles.play}
              aria-pressed={playing}
              aria-label={playing ? "Pause the film" : "Play the film"}
              onClick={() => setPlaying((value) => !value)}
            >
              {playing ? <Pause /> : <Play />}
              <span>{playing ? "Pause" : "Play"}</span>
            </button>
          </div>
        </Col>
        <Col span={12} lg={5}>
          <div className="d-flex flex-column justify-content-between gap-4 h-100 py-2">
            <p className="fg-3 small mb-0">{playing ? "Playing, 0:18" : "1 min 12 sec"}</p>
            <blockquote className="mb-0" style={{ fontSize: "1.75rem", letterSpacing: "-0.03em", lineHeight: 1.2 }}>
              We moved the review onto the project. The Monday meeting is gone.
            </blockquote>
            <p className="mb-0">
              Amina Okonkwo
              <span className="d-block fg-3 small">Product, Northwind</span>
            </p>
          </div>
        </Col>
      </Row>
    </section>
  );
}
