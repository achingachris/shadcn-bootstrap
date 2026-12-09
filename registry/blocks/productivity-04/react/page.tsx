"use client";

import { useEffect, useState } from "react";
import { Pause, Play, Square } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

interface Entry {
  id: string;
  project: string;
  note: string;
  minutes: number;
}

const seed: Entry[] = [
  { id: "e1", project: "Blocks catalog", note: "Task list block", minutes: 95 },
  { id: "e2", project: "Theme generator", note: "Font picker polish", minutes: 40 },
  { id: "e3", project: "Docs coverage", note: "Bootstrap forms menu", minutes: 55 },
];

function formatTime(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

function formatMinutes(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export default function Page() {
  const [entries, setEntries] = useState(seed);
  const [project, setProject] = useState("Blocks catalog");
  const [note, setNote] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const stopAndSave = () => {
    if (seconds < 1) {
      setRunning(false);
      return;
    }
    const minutes = Math.max(1, Math.round(seconds / 60));
    setEntries((prev) => [
      { id: `e${Date.now()}`, project, note: note.trim() || "Untitled entry", minutes },
      ...prev,
    ]);
    setSeconds(0);
    setRunning(false);
    setNote("");
  };

  const todayTotal = entries.reduce((sum, e) => sum + e.minutes, 0) + Math.floor(seconds / 60);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "40rem" }}>
      <header>
        <p className="fg-3 small mb-1">Today</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Time tracker
        </h1>
      </header>

      <section
        className="p-4 md:p-5 d-flex flex-column gap-4"
        style={{
          background: "var(--foreground)",
          color: "var(--background)",
          borderRadius: "var(--radius)",
        }}
      >
        <div className="d-flex align-items-end justify-content-between gap-3">
          <div>
            <p className="small mb-1" style={{ opacity: 0.7 }}>
              Running timer
            </p>
            <p className="mb-0 font-monospace fw-semibold" style={{ fontSize: "2.25rem", letterSpacing: "-0.04em", color: "inherit" }}>
              {formatTime(seconds)}
            </p>
          </div>
          <Badge variant="outline" style={{ color: "inherit", borderColor: "currentColor" }}>
            {formatMinutes(todayTotal)} today
          </Badge>
        </div>

        <div className="d-grid gap-3" style={{ gridTemplateColumns: "1fr" }}>
          <Field>
            <FieldLabel htmlFor="timer-project" style={{ color: "inherit" }}>
              Project
            </FieldLabel>
            <Input
              id="timer-project"
              value={project}
              onChange={(e) => setProject(e.target.value)}
              style={{ background: "transparent", color: "inherit", borderColor: "color-mix(in oklab, var(--background) 35%, transparent)" }}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="timer-note" style={{ color: "inherit" }}>
              Note
            </FieldLabel>
            <Input
              id="timer-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What are you working on?"
              style={{ background: "transparent", color: "inherit", borderColor: "color-mix(in oklab, var(--background) 35%, transparent)" }}
            />
          </Field>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            onClick={() => setRunning((v) => !v)}
            style={
              {
                "--bs-btn-color": "var(--foreground)",
                "--bs-btn-bg": "var(--background)",
                "--bs-btn-border-color": "var(--background)",
                "--bs-btn-hover-color": "var(--foreground)",
                "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 90%, transparent)",
                "--bs-btn-hover-border-color": "var(--background)",
              } as React.CSSProperties
            }
          >
            {running ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
            {running ? "Pause" : "Start"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={stopAndSave}
            style={{ color: "inherit", borderColor: "currentColor", background: "transparent" }}
          >
            <Square size={14} aria-hidden="true" />
            Stop and save
          </Button>
        </div>
      </section>

      <section className="d-flex flex-column gap-2">
        <div className="d-flex align-items-center justify-content-between border-bottom pb-2">
          <h2 className="h6 mb-0">Today&apos;s entries</h2>
          <span className="fg-3 small">{entries.length} logged</span>
        </div>
        {entries.length === 0 ? (
          <p className="fg-3 small mb-0 py-4">No entries yet. Start the timer to log your first block.</p>
        ) : (
          <ul className="list-unstyled mb-0">
            {entries.map((entry) => (
              <li key={entry.id} className="d-flex align-items-center justify-content-between gap-3 py-3 border-bottom">
                <div>
                  <p className="small fw-medium mb-0">{entry.project}</p>
                  <p className="fg-3 small mb-0">{entry.note}</p>
                </div>
                <span className="font-monospace small">{formatMinutes(entry.minutes)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
