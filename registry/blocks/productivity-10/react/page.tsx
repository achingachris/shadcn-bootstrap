"use client";

import { useState } from "react";
import { Plus, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";

interface Note {
  id: string;
  title: string;
  body: string;
  tags: string[];
  updated: string;
}

const seed: Note[] = [
  {
    id: "n1",
    title: "Block composition checklist",
    body: "Vary layouts: hairline list, inverted band, split inspector, table grid. Keep tokens only.",
    tags: ["design", "blocks"],
    updated: "Today",
  },
  {
    id: "n2",
    title: "Meeting with design systems",
    body: "Align on sticky note colors for the whiteboard demo. Prefer bg-1 over custom hex.",
    tags: ["meeting"],
    updated: "Yesterday",
  },
  {
    id: "n3",
    title: "SQL console ideas",
    body: "History on the left, editor on top, results below. Fake query latency is fine.",
    tags: ["dev", "blocks"],
    updated: "Mon",
  },
];

export default function Page() {
  const [notes, setNotes] = useState(seed);
  const [selectedId, setSelectedId] = useState(seed[0].id);
  const [query, setQuery] = useState("");
  const selected = notes.find((note) => note.id === selectedId) ?? notes[0];

  const visible = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(query.toLowerCase()) ||
      note.body.toLowerCase().includes(query.toLowerCase()) ||
      note.tags.some((tag) => tag.includes(query.toLowerCase())),
  );

  const updateSelected = (patch: Partial<Note>) => {
    setNotes((prev) => prev.map((note) => (note.id === selected.id ? { ...note, ...patch, updated: "Just now" } : note)));
  };

  const createNote = () => {
    const id = `n${Date.now()}`;
    const note: Note = { id, title: "Untitled note", body: "", tags: ["draft"], updated: "Just now" };
    setNotes((prev) => [note, ...prev]);
    setSelectedId(id);
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "74rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Library</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Notes
          </h1>
        </div>
        <Button type="button" size="sm" onClick={createNote}>
          <Plus size={14} aria-hidden="true" />
          New note
        </Button>
      </header>

      <Row className="g-4">
        <Col lg={4} className="d-flex flex-column gap-3">
          <InputGroup>
            <InputGroupAddon>
              <Search size={14} aria-hidden="true" />
            </InputGroupAddon>
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search notes..." aria-label="Search notes" />
          </InputGroup>
          <ul className="list-unstyled mb-0 border" style={{ borderRadius: "var(--radius)" }}>
            {visible.length === 0 ? (
              <li className="p-4 fg-3 small">No notes match your search.</li>
            ) : (
              visible.map((note, idx) => (
                <li key={note.id} className={idx > 0 ? "border-top" : ""}>
                  <button
                    type="button"
                    aria-current={note.id === selected.id ? "true" : undefined}
                    onClick={() => setSelectedId(note.id)}
                    className={`w-100 text-start border-0 p-3 d-flex flex-column gap-1 ${
                      note.id === selected.id ? "bg-1" : "bg-transparent"
                    }`}
                    style={{ cursor: "pointer" }}
                  >
                    <span className="small fw-medium">{note.title}</span>
                    <span className="fg-3" style={{ fontSize: "0.75rem" }}>
                      {note.updated}
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </Col>

        <Col lg={8} className="d-flex flex-column gap-3">
          <Input
            aria-label="Note title"
            value={selected.title}
            onChange={(e) => updateSelected({ title: e.target.value })}
            className="border-0 shadow-none px-0 fw-semibold"
            style={{ fontSize: "1.5rem", letterSpacing: "-0.03em" }}
          />
          <div className="d-flex flex-wrap gap-2">
            {selected.tags.map((tag) => (
              <Chip key={tag}>{tag}</Chip>
            ))}
            <Badge variant="outline">{selected.updated}</Badge>
          </div>
          <Textarea
            aria-label="Note body"
            rows={14}
            value={selected.body}
            onChange={(e) => updateSelected({ body: e.target.value })}
          />
        </Col>
      </Row>
    </main>
  );
}
