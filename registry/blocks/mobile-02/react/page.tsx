"use client";

import { useState } from "react";
import { MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";

import styles from "./page.module.css";

const notes = [
  { id: "n1", title: "Sprint retro notes", meta: "Edited 2h ago" },
  { id: "n2", title: "Vendor follow-ups", meta: "Edited yesterday" },
  { id: "n3", title: "Launch checklist", meta: "Edited Mon" },
];

export default function Page() {
  const [open, setOpen] = useState(true);
  const [status, setStatus] = useState("Choose an action for Launch checklist.");

  const run = (label: string) => {
    setStatus(`${label} selected.`);
    setOpen(false);
  };

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
      <div className={styles.frame} role="group" aria-label="Phone preview">
        <header className="px-3 py-3 border-bottom d-flex align-items-center justify-content-between gap-2">
          <div>
            <p className="fg-3 small mb-0">Files</p>
            <h1 className="h5 mb-0" style={{ letterSpacing: "-0.03em" }}>
              Notes
            </h1>
          </div>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            aria-label="Open actions for Launch checklist"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <MoreHorizontal size={18} aria-hidden="true" />
          </Button>
        </header>

        <ul className="list-unstyled mb-0 flex-fill overflow-auto px-3">
          {notes.map((note, index) => (
            <li key={note.id} className={`py-3 ${index > 0 ? "border-top" : ""}`}>
              <p className="mb-0 fw-medium">{note.title}</p>
              <p className="fg-3 small mb-0">{note.meta}</p>
            </li>
          ))}
        </ul>

        <p className="px-3 py-3 border-top small fg-3 mb-0" role="status">
          {status}
        </p>

        {open ? (
          <>
            <button
              type="button"
              className={styles.scrim}
              aria-label="Dismiss action sheet"
              onClick={() => setOpen(false)}
            />
            <div className={styles.sheet} role="dialog" aria-modal="true" aria-label="Note actions">
              <div className={styles.group}>
                <button type="button" className={styles.action} onClick={() => run("Share")}>
                  Share
                </button>
                <button type="button" className={styles.action} onClick={() => run("Duplicate")}>
                  Duplicate
                </button>
                <button
                  type="button"
                  className={`${styles.action} ${styles.destructive}`}
                  onClick={() => run("Delete")}
                >
                  Delete note
                </button>
              </div>
              <button
                type="button"
                className={`${styles.action} ${styles.cancel}`}
                onClick={() => {
                  setStatus("Canceled.");
                  setOpen(false);
                }}
              >
                Cancel
              </button>
            </div>
          </>
        ) : null}
      </div>
    </main>
  );
}
