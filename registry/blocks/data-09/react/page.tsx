"use client";

import { useState } from "react";
import { Archive, ChevronLeft, ChevronRight, Pin, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Entry {
  id: string;
  title: string;
  meta: string;
  pinned: boolean;
}

const seed: Entry[] = [
  { id: "m1", title: "Confirm EU data residency sign-off", meta: "Legal · Due today", pinned: true },
  { id: "m2", title: "Publish Bootstrap 6 alpha.2 migration note", meta: "Docs · Updated 1h ago", pinned: false },
  { id: "m3", title: "Rotate staging webhook signing key", meta: "Security · Due tomorrow", pinned: false },
  { id: "m4", title: "Send Q2 enterprise usage summary", meta: "Billing · Draft", pinned: false },
];

export default function Page() {
  const [items, setItems] = useState(seed);
  const [revealed, setRevealed] = useState<string | null>("m2");

  const togglePin = (id: string) =>
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, pinned: !item.pinned } : item)));

  const removeItem = (id: string) => setItems((prev) => prev.filter((item) => item.id !== id));

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "52rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p className="fg-3 small mb-1">Actionable items</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            List with inline and reveal actions
          </h1>
        </div>
        {items.length === 0 ? (
          <Button type="button" size="sm" variant="outline" onClick={() => setItems(seed)}>
            Restore items
          </Button>
        ) : null}
      </header>

      <ul className="list-unstyled mb-0 border overflow-hidden" style={{ borderRadius: "var(--radius)" }}>
        {items.map((item, idx) => {
          const isRevealed = revealed === item.id;
          return (
            <li
              key={item.id}
              className={`d-flex align-items-stretch justify-content-between ${idx > 0 ? "border-top" : ""}`}
            >
              <div className="p-3 md:p-4 flex-fill d-flex align-items-center justify-content-between gap-3">
                <div>
                  <div className="d-flex align-items-center gap-2">
                    <span className="fw-medium small">{item.title}</span>
                    {item.pinned ? <Badge variant="secondary">Pinned</Badge> : null}
                  </div>
                  <span className="fg-3 small">{item.meta}</span>
                </div>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  aria-expanded={isRevealed}
                  aria-label={isRevealed ? `Hide actions for ${item.title}` : `Reveal actions for ${item.title}`}
                  onClick={() => setRevealed(isRevealed ? null : item.id)}
                >
                  {isRevealed ? <ChevronRight size={15} aria-hidden="true" /> : <ChevronLeft size={15} aria-hidden="true" />}
                </Button>
              </div>

              {isRevealed ? (
                <div className="d-flex align-items-center gap-1 px-3 border-start bg-1">
                  <Button type="button" size="sm" variant="ghost" onClick={() => togglePin(item.id)}>
                    <Pin size={14} aria-hidden="true" />
                    {item.pinned ? "Unpin" : "Pin"}
                  </Button>
                  <Button type="button" size="sm" variant="ghost" onClick={() => removeItem(item.id)}>
                    <Archive size={14} aria-hidden="true" />
                    Archive
                  </Button>
                  <Button type="button" size="sm" variant="destructive" onClick={() => removeItem(item.id)}>
                    <Trash2 size={14} aria-hidden="true" />
                    Delete
                  </Button>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
