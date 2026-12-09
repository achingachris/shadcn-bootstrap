"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Pencil, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Row = { id: string; label: string; value: string };

function InlineField({
  label,
  value,
  onSave,
}: {
  label: string;
  value: string;
  onSave: (next: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) {
      setDraft(value);
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing, value]);

  if (!editing) {
    return (
      <div className="d-flex align-items-center justify-content-between gap-3 py-3 border-bottom">
        <div>
          <p className="small fg-3 mb-1">{label}</p>
          <p className="mb-0 fw-medium">{value || <span className="fg-3 fw-normal">Empty</span>}</p>
        </div>
        <Button type="button" size="sm" variant="ghost" aria-label={`Edit ${label}`} onClick={() => setEditing(true)}>
          <Pencil size={14} aria-hidden="true" />
        </Button>
      </div>
    );
  }

  return (
    <div className="py-3 border-bottom">
      <p className="small fg-3 mb-2">{label}</p>
      <div className="d-flex align-items-center gap-2">
        <Input
          ref={inputRef}
          aria-label={label}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              onSave(draft.trim());
              setEditing(false);
            }
            if (e.key === "Escape") {
              e.preventDefault();
              setDraft(value);
              setEditing(false);
            }
          }}
        />
        <Button
          type="button"
          size="sm"
          aria-label="Save"
          onClick={() => {
            onSave(draft.trim());
            setEditing(false);
          }}
        >
          <Check size={14} aria-hidden="true" />
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          aria-label="Cancel"
          onClick={() => {
            setDraft(value);
            setEditing(false);
          }}
        >
          <X size={14} aria-hidden="true" />
        </Button>
      </div>
      <p className="small fg-3 mb-0 mt-2">Enter to save · Escape to cancel</p>
    </div>
  );
}

export default function Page() {
  const [rows, setRows] = useState<Row[]>([
    { id: "title", label: "Job title", value: "Product designer" },
    { id: "location", label: "Location", value: "Mombasa, KE" },
    { id: "timezone", label: "Time zone", value: "Africa/Nairobi" },
  ]);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style={{ maxWidth: "28rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Inline edit
        </h1>
        <p className="fg-3 mb-0">Click a row, edit, then Enter or Escape.</p>
      </header>
      <div>
        {rows.map((row) => (
          <InlineField
            key={row.id}
            label={row.label}
            value={row.value}
            onSave={(value) => setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, value } : r)))}
          />
        ))}
      </div>
    </main>
  );
}
