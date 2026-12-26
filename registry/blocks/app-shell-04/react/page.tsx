"use client";

import { useState } from "react";
import { Inbox, Layers, MessageSquare, Send } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import styles from "./page.module.css";

const folders = [
  { id: "inbox", label: "Inbox", count: 3, icon: Inbox },
  { id: "assigned", label: "Assigned", count: 2, icon: Layers },
  { id: "mentions", label: "Mentions", count: 1, icon: MessageSquare },
  { id: "sent", label: "Sent", count: 0, icon: Send },
];

const threads = [
  { id: "t1", from: "Mei Lin", initials: "ML", subject: "Sign-off on Q3 pricing copy", preview: "Updated the annual discount line and removed the footnote.", time: "10:14", tag: "Review" },
  { id: "t2", from: "Samir Rahman", initials: "SR", subject: "Region selector for EU workspaces", preview: "Frankfurt cluster is live in staging. Ready for smoke test.", time: "09:42", tag: "Infra" },
  { id: "t3", from: "Elena Voss", initials: "EV", subject: "Friday note draft #19", preview: "Three shipped items ready to edit before 16:00.", time: "Yesterday", tag: "Editorial" },
];

export default function Page() {
  const [folder, setFolder] = useState("inbox");
  const [selectedId, setSelectedId] = useState("t1");
  const current = threads.find((t) => t.id === selectedId) ?? threads[0];

  return (
    <div className={styles.layout}>
      <aside className={styles.rail} aria-label="Folders">
        <p className="fw-semibold px-3 py-3 mb-0 border-bottom">Mailroom</p>
        <nav className="p-2 d-flex flex-column gap-1">
          {folders.map((f) => {
            const Icon = f.icon;
            const active = folder === f.id;
            return (
              <Button
                key={f.id}
                type="button"
                onClick={() => setFolder(f.id)}
                variant="ghost"
                size="sm"
                className="w-100 justify-content-between"
                style={active ? { background: "var(--background)", fontWeight: 600 } : undefined}
              >
                <span className="d-flex align-items-center gap-2">
                  <Icon size={14} aria-hidden="true" />
                  {f.label}
                </span>
                {f.count > 0 ? <span className="fg-3 small">{f.count}</span> : null}
              </Button>
            );
          })}
        </nav>
      </aside>

      <section className={styles.list} aria-label="Thread list">
        <div className="px-3 py-3 border-bottom d-flex align-items-center justify-content-between">
          <span className="fw-medium text-capitalize">{folder}</span>
          <span className="fg-3 small">{threads.length} threads</span>
        </div>
        <ul className="list-unstyled mb-0">
          {threads.map((t) => {
            const active = t.id === selectedId;
            return (
              <li key={t.id} className="border-bottom">
                <button
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => setSelectedId(t.id)}
                  className="w-100 text-start border-0 p-3 d-flex flex-column gap-1"
                  style={{
                    background: active ? "var(--muted)" : "transparent",
                    color: "var(--foreground)",
                    cursor: "pointer",
                  }}
                >
                  <div className="d-flex align-items-center justify-content-between gap-2 w-100">
                    <span className="fw-medium small">{t.from}</span>
                    <span className="fg-3" style={{ fontSize: "0.75rem", fontVariantNumeric: "tabular-nums" }}>
                      {t.time}
                    </span>
                  </div>
                  <p className="mb-0 small fw-medium text-truncate">{t.subject}</p>
                  <p className="mb-0 fg-3 text-truncate" style={{ fontSize: "0.8rem" }}>
                    {t.preview}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <main className="p-5 d-flex flex-column gap-4 min-w-0">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3">
          <div className="d-flex align-items-center gap-3">
            <Avatar>
              <AvatarFallback>{current.initials}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="h5 mb-0">{current.subject}</h1>
              <p className="fg-3 small mb-0">
                {current.from} · {current.time}
              </p>
            </div>
          </div>
          <Badge variant="outline">{current.tag}</Badge>
        </div>

        <p className="mb-0" style={{ maxWidth: "40rem", lineHeight: 1.65 }}>
          {current.preview} Let me know if anything else needs an edit before we publish to the workspace.
        </p>

        <div className="d-flex gap-2 mt-auto border-top pt-3">
          <Button type="button" size="sm">
            Approve
          </Button>
          <Button type="button" variant="outline" size="sm">
            Reply
          </Button>
        </div>
      </main>
    </div>
  );
}
