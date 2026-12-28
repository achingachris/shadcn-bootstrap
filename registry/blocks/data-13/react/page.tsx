"use client";

import { useState } from "react";
import { FileText, Folder, LayoutGrid, List } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

interface Entry {
  id: string;
  name: string;
  folder: string;
  kind: "folder" | "file";
  size: string;
  updated: string;
  owner: string;
}

const files: Entry[] = [
  { id: "d1", name: "brand-assets", folder: "root", kind: "folder", size: "12 items", updated: "Today", owner: "Noah Kim" },
  { id: "d2", name: "contracts", folder: "root", kind: "folder", size: "6 items", updated: "Yesterday", owner: "Priya Nair" },
  { id: "f1", name: "q2-board-deck.pdf", folder: "root", kind: "file", size: "4.8 MB", updated: "2h ago", owner: "Amara Osei" },
  { id: "f2", name: "token-audit.csv", folder: "root", kind: "file", size: "184 KB", updated: "4h ago", owner: "Claire Dubois" },
  { id: "f3", name: "logo-mark.svg", folder: "brand-assets", kind: "file", size: "12 KB", updated: "Today", owner: "Noah Kim" },
  { id: "f4", name: "og-card.png", folder: "brand-assets", kind: "file", size: "410 KB", updated: "Yesterday", owner: "Noah Kim" },
  { id: "f5", name: "msa-northwind-2026.pdf", folder: "contracts", kind: "file", size: "1.2 MB", updated: "3d ago", owner: "Priya Nair" },
];

export default function Page() {
  const [cwd, setCwd] = useState("root");
  const [view, setView] = useState<"list" | "grid">("list");
  const [selectedId, setSelectedId] = useState("f1");

  const entries = files.filter((f) => f.folder === cwd);
  const selected = files.find((f) => f.id === selectedId) ?? entries[0];

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "74rem" }}>
      <h1 className="visually-hidden">Workspace files</h1>
      <header className="d-flex flex-wrap align-items-center justify-content-between gap-3 border-bottom pb-3">
        <nav aria-label="Breadcrumb" className="d-flex align-items-center gap-2 small">
          <Button type="button" onClick={() => setCwd("root")} variant="ghost" size="sm" className="p-0 fw-medium">
            Workspace files
          </Button>
          {cwd !== "root" ? (
            <>
              <span className="fg-3">/</span>
              <span className="font-monospace">{cwd}</span>
            </>
          ) : null}
        </nav>

        <div className="d-inline-flex border p-1 gap-1" style={{ borderRadius: "var(--radius)" }}>
          <Button type="button" size="icon-sm" variant={view === "list" ? "secondary" : "ghost"} aria-pressed={view === "list"} onClick={() => setView("list")} aria-label="List view">
            <List size={14} aria-hidden="true" />
          </Button>
          <Button type="button" size="icon-sm" variant={view === "grid" ? "secondary" : "ghost"} aria-pressed={view === "grid"} onClick={() => setView("grid")} aria-label="Grid view">
            <LayoutGrid size={14} aria-hidden="true" />
          </Button>
        </div>
      </header>

      <Row className="g-4">
        <Col lg={8}>
          {view === "list" ? (
            <ul className="list-unstyled mb-0 border" style={{ borderRadius: "var(--radius)" }}>
              {entries.map((entry, idx) => (
                <li key={entry.id} className={idx > 0 ? "border-top" : ""}>
                  <button
                    type="button"
                    aria-current={selected?.id === entry.id ? "true" : undefined}
                    onClick={() => (entry.kind === "folder" ? setCwd(entry.name) : setSelectedId(entry.id))}
                    className={`w-100 text-start border-0 px-3 py-3 d-flex align-items-center justify-content-between gap-3 small ${
                      selected?.id === entry.id ? "bg-1" : "bg-transparent"
                    }`}
                    style={{ cursor: "pointer" }}
                  >
                    <span className="d-inline-flex align-items-center gap-2 fw-medium">
                      {entry.kind === "folder" ? <Folder size={15} aria-hidden="true" /> : <FileText size={15} className="fg-3" aria-hidden="true" />}
                      <span className="font-monospace">{entry.name}</span>
                    </span>
                    <span className="fg-3 font-monospace">{entry.size}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <Row className="g-3">
              {entries.map((entry) => (
                <Col key={entry.id} span={6} sm={4}>
                  <button
                    type="button"
                    aria-current={selected?.id === entry.id ? "true" : undefined}
                    onClick={() => (entry.kind === "folder" ? setCwd(entry.name) : setSelectedId(entry.id))}
                    className={`w-100 text-start border p-3 d-flex flex-column gap-3 ${selected?.id === entry.id ? "bg-1" : "bg-body"}`}
                    style={{ borderRadius: "var(--radius)", cursor: "pointer" }}
                  >
                    {entry.kind === "folder" ? <Folder size={18} aria-hidden="true" /> : <FileText size={18} className="fg-3" aria-hidden="true" />}
                    <div>
                      <span className="font-monospace small fw-medium d-block text-truncate">{entry.name}</span>
                      <span className="fg-3" style={{ fontSize: "0.75rem" }}>
                        {entry.size}
                      </span>
                    </div>
                  </button>
                </Col>
              ))}
            </Row>
          )}
        </Col>

        <Col lg={4}>
          {selected ? (
            <aside className="border p-4 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
              <div className="d-flex align-items-center justify-content-between">
                <Badge variant="outline">{selected.kind}</Badge>
                <span className="fg-3 small">{selected.updated}</span>
              </div>
              <h2 className="h6 font-monospace mb-0 text-break">{selected.name}</h2>
              <dl className="mb-0 small border-top pt-3 d-flex flex-column gap-2">
                <div className="d-flex justify-content-between">
                  <dt className="fg-3 fw-normal">Size</dt>
                  <dd className="mb-0 font-monospace">{selected.size}</dd>
                </div>
                <div className="d-flex justify-content-between">
                  <dt className="fg-3 fw-normal">Owner</dt>
                  <dd className="mb-0">{selected.owner}</dd>
                </div>
              </dl>
            </aside>
          ) : null}
        </Col>
      </Row>
    </main>
  );
}
