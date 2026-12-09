"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

import styles from "./page.module.css";

const title = {
  color: "white",
  fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
  letterSpacing: "-0.035em",
  lineHeight: 1.05,
  fontWeight: 600,
};

export default function Page() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className={styles.stage} data-playing={playing || undefined}>
      <div className={styles.poster} aria-hidden="true" />
      <button
        type="button"
        className={styles.play}
        aria-pressed={playing}
        aria-label={playing ? "Pause the film" : "Play the film"}
        onClick={() => setPlaying((on) => !on)}
      >
        {playing ? <Pause /> : <Play />}
      </button>
      <div className="d-flex flex-column gap-2 p-7" style={{ maxWidth: "36rem" }}>
        <p className="mb-0 small" style={{ color: "rgb(255 255 255 / 72%)" }}>
          {playing ? "Playing, 0:12" : "2 min 40 sec"}
        </p>
        <h1 className="mb-0" style={title}>
          A film behind the headline
        </h1>
        <p className="mb-0" style={{ color: "rgb(255 255 255 / 82%)" }}>
          The play control sits on the poster. Point the block at your own video when you have a file to show.
        </p>
      </div>
    </section>
  );
}
