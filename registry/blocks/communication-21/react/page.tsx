"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { X } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

import styles from "./page.module.css";

const stories = [
  { id: "s1", name: "Mei", initials: "ML", seen: false, frames: ["Pricing sign-off day", "Desk setup for focus Friday"] },
  { id: "s2", name: "Elena", initials: "EV", seen: false, frames: ["Cover lockup v3"] },
  { id: "s3", name: "Samir", initials: "SR", seen: true, frames: ["Frankfurt lights green"] },
  { id: "s4", name: "Jon", initials: "JP", seen: true, frames: ["Docs sprint board"] },
];

export default function Page() {
  const [active, setActive] = useState<string | null>(null);
  const [frame, setFrame] = useState(0);
  const [seen, setSeen] = useState(() => Object.fromEntries(stories.map((s) => [s.id, s.seen])));

  const current = stories.find((s) => s.id === active) ?? null;

  useEffect(() => {
    if (!current) return;
    const id = window.setTimeout(() => {
      if (frame < current.frames.length - 1) setFrame((f) => f + 1);
      else {
        setSeen((prev) => ({ ...prev, [current.id]: true }));
        const idx = stories.findIndex((s) => s.id === current.id);
        const next = stories[idx + 1];
        if (next) {
          setActive(next.id);
          setFrame(0);
        } else {
          setActive(null);
          setFrame(0);
        }
      }
    }, 4000);
    return () => window.clearTimeout(id);
  }, [current, frame]);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header>
        <p className="fg-3 small mb-1">Today</p>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>Stories</h1>
      </header>

      <ul className="list-unstyled d-flex gap-3 overflow-auto mb-0 pb-1" aria-label="Stories strip">
        {stories.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              className="border-0 bg-transparent p-0 d-flex flex-column align-items-center gap-2"
              style={{ cursor: "pointer", color: "var(--foreground)" }}
              onClick={() => { setActive(s.id); setFrame(0); }}
            >
              <span className={`${styles.ring} ${seen[s.id] ? styles.ringSeen : ""}`}>
                <Avatar style={{ border: "2px solid var(--background)" }}>
                  <AvatarFallback>{s.initials}</AvatarFallback>
                </Avatar>
              </span>
              <span className="small">{s.name}</span>
            </button>
          </li>
        ))}
      </ul>

      {current ? (
        <div className={styles.viewer} role="dialog" aria-label={`${current.name}'s story`}>
          <div className={styles.progressRow} aria-hidden="true">
            {current.frames.map((_, i) => (
              <div key={i} className={styles.seg} data-done={i < frame} data-active={i === frame}>
                <div className={styles.segFill} />
              </div>
            ))}
          </div>
          <div className="px-3 d-flex align-items-center justify-content-between" style={{ color: "inherit" }}>
            <div className="d-flex align-items-center gap-2">
              <Avatar><AvatarFallback>{current.initials}</AvatarFallback></Avatar>
              <span className="small fw-medium" style={{ color: "inherit" }}>{current.name}</span>
            </div>
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              aria-label="Close story"
              onClick={() => setActive(null)}
              style={{ "--bs-btn-color": "var(--background)", "--bs-btn-hover-color": "var(--background)", "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 12%, transparent)" } as CSSProperties}
            >
              <X size={16} />
            </Button>
          </div>
          <button
            type="button"
            className="flex-grow-1 border-0 d-flex align-items-center justify-content-center px-4 text-center"
            style={{ background: "transparent", color: "inherit", cursor: "pointer", minHeight: "14rem" }}
            onClick={() => {
              if (frame < current.frames.length - 1) setFrame((f) => f + 1);
              else {
                setSeen((prev) => ({ ...prev, [current.id]: true }));
                setActive(null);
              }
            }}
          >
            <p className="h4 mb-0" style={{ color: "inherit", letterSpacing: "-0.03em" }}>{current.frames[frame]}</p>
          </button>
        </div>
      ) : (
        <p className="fg-3 mb-0">Select a story to open the viewer.</p>
      )}
    </main>
  );
}
