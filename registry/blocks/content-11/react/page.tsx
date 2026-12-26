"use client";

import { useState } from "react";
import { Maximize2, Pause, Play, Volume2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

import styles from "./page.module.css";

const chapters = [
  { id: "intro", label: "Introduction", start: "0:00", seconds: 0 },
  { id: "setup", label: "Project setup", start: "1:42", seconds: 102 },
  { id: "tokens", label: "Tokens and themes", start: "4:18", seconds: 258 },
  { id: "ship", label: "Shipping the page", start: "8:05", seconds: 485 },
];

const DURATION = 612;

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function Page() {
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(102);
  const active = [...chapters].reverse().find((chapter) => position >= chapter.seconds) ?? chapters[0]!;

  return (
    <main className="px-7 py-11">
      <div className="mx-auto d-flex flex-column gap-5" style={{ maxWidth: "52rem" }}>
        <header>
          <h1 className="h2 mb-2" style={{ letterSpacing: "-0.03em" }}>
            Building a reading layout
          </h1>
          <p className="fg-3 mb-0">Custom controls on a poster frame. Chapters jump the scrubber; nothing autoplays.</p>
        </header>

        <div className={styles.stage}>
          <Image fluid src="/placeholder.svg" alt="" />
          <div className={styles.controls}>
            <Progress value={(position / DURATION) * 100} aria-label="Playback progress" />
            <div className="d-flex align-items-center justify-content-between gap-3">
              <div className="d-flex align-items-center gap-2">
                <Button
                  type="button"
                  size="icon-sm"
                  variant="outline"
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={() => setPlaying((value) => !value)}
                >
                  {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
                </Button>
                <Button type="button" size="icon-sm" variant="outline" aria-label="Volume">
                  <Volume2 aria-hidden="true" />
                </Button>
                <span className="small font-tabular-nums">
                  {formatTime(position)} / {formatTime(DURATION)}
                </span>
              </div>
              <Button type="button" size="icon-sm" variant="outline" aria-label="Fullscreen">
                <Maximize2 aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>

        <div>
          <h2 className="h6 text-uppercase fg-3 mb-3" style={{ letterSpacing: "0.06em" }}>
            Chapters
          </h2>
          <ul className="list-unstyled d-flex flex-column gap-1 mb-0">
            {chapters.map((chapter, index) => {
              const isActive = chapter.id === active.id;
              return (
                <li key={chapter.id}>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className={cn("w-100 justify-content-between px-3", isActive && styles.chapterActive)}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => {
                      setPosition(chapter.seconds);
                      setPlaying(true);
                    }}
                  >
                    <span>
                      <span className="fg-3 me-2 font-tabular-nums">{index + 1}.</span>
                      {chapter.label}
                    </span>
                    <span className="fg-3 font-tabular-nums">{chapter.start}</span>
                  </Button>
                  {index < chapters.length - 1 ? <Separator className="my-1" /> : null}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </main>
  );
}
