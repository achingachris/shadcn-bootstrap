"use client";

import { useState } from "react";
import { MousePointer2, StickyNote, Trash2, Type } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

import styles from "./page.module.css";

type Tool = "select" | "note" | "text";

interface Note {
  id: string;
  text: string;
  x: number;
  y: number;
  tone: "bg-1" | "bg-body";
}

const seed: Note[] = [
  { id: "n1", text: "Ship productivity blocks before overlays", x: 8, y: 12, tone: "bg-1" },
  { id: "n2", text: "Keep compositions varied across the set", x: 36, y: 28, tone: "bg-body" },
  { id: "n3", text: "Inverted surface for the timer only", x: 62, y: 16, tone: "bg-1" },
];

export default function Page() {
  const [tool, setTool] = useState<Tool>("select");
  const [notes, setNotes] = useState(seed);
  const [selectedId, setSelectedId] = useState<string | null>("n1");

  const addNote = (event: React.MouseEvent<HTMLDivElement>) => {
    if (tool !== "note") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const id = `n${Date.now()}`;
    setNotes((prev) => [...prev, { id, text: "New sticky", x: Math.min(x, 78), y: Math.min(y, 70), tone: "bg-1" }]);
    setSelectedId(id);
    setTool("select");
  };

  const removeSelected = () => {
    if (!selectedId) return;
    setNotes((prev) => prev.filter((note) => note.id !== selectedId));
    setSelectedId(null);
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style={{ maxWidth: "72rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Workshop</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Whiteboard
          </h1>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <ButtonGroup aria-label="Tools">
            <Button
              type="button"
              size="sm"
              variant={tool === "select" ? "secondary" : "outline"}
              onClick={() => setTool("select")}
              aria-pressed={tool === "select"}
            >
              <MousePointer2 size={14} aria-hidden="true" />
              Select
            </Button>
            <Button
              type="button"
              size="sm"
              variant={tool === "note" ? "secondary" : "outline"}
              onClick={() => setTool("note")}
              aria-pressed={tool === "note"}
            >
              <StickyNote size={14} aria-hidden="true" />
              Sticky
            </Button>
            <Button
              type="button"
              size="sm"
              variant={tool === "text" ? "secondary" : "outline"}
              onClick={() => setTool("text")}
              aria-pressed={tool === "text"}
              disabled
              title="Text tool is a placeholder in this demo"
            >
              <Type size={14} aria-hidden="true" />
              Text
            </Button>
          </ButtonGroup>
          <Button type="button" size="sm" variant="outline" disabled={!selectedId} onClick={removeSelected}>
            <Trash2 size={14} aria-hidden="true" />
            Delete
          </Button>
        </div>
      </header>

      <div
        className={`border ${styles.canvas}`}
        onClick={addNote}
        role="application"
        aria-label="Whiteboard canvas. Choose Sticky then click to add a note."
      >
        {notes.map((note) => (
          <textarea
            key={note.id}
            className={`${styles.note} ${note.tone}`}
            style={{
              left: `${note.x}%`,
              top: `${note.y}%`,
              outline: selectedId === note.id ? "2px solid var(--foreground)" : undefined,
              outlineOffset: selectedId === note.id ? "2px" : undefined,
            }}
            value={note.text}
            onClick={(event) => {
              event.stopPropagation();
              setSelectedId(note.id);
              setTool("select");
            }}
            onChange={(event) =>
              setNotes((prev) => prev.map((item) => (item.id === note.id ? { ...item, text: event.target.value } : item)))
            }
            aria-label="Sticky note"
          />
        ))}
      </div>

      <p className="fg-3 small mb-0">
        {tool === "note" ? "Click the canvas to place a sticky note." : `${notes.length} notes on the board.`}
      </p>
    </main>
  );
}
