"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Chip, ChipRemove } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";

export default function Page() {
  const [tags, setTags] = useState(["bootstrap-6", "tokens", "a11y", "rtl", "dark-mode", "registry"]);
  const [draft, setDraft] = useState("");

  const addTag = (event: React.FormEvent) => {
    event.preventDefault();
    const clean = draft.trim().toLowerCase().replace(/\s+/g, "-");
    if (!clean || tags.includes(clean)) return;
    setTags((prev) => [...prev, clean]);
    setDraft("");
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "52rem" }}>
      <header>
        <p className="fg-3 small mb-1">Taxonomy</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Badge and tag list
        </h1>
      </header>

      <section className="border p-4 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
        <h2 className="h6 mb-0">Editable tags</h2>
        <div className="d-flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Chip key={tag} variant="outline">
              {tag}
              <ChipRemove
                aria-label={`Remove ${tag}`}
                onClick={() => setTags((prev) => prev.filter((item) => item !== tag))}
              />
            </Chip>
          ))}
        </div>
        <form onSubmit={addTag} className="d-flex flex-wrap gap-2 pt-2">
          <Input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Add tag..." aria-label="New tag" style={{ maxWidth: "14rem" }} />
          <Button type="submit" size="sm" variant="outline">
            <Plus size={14} aria-hidden="true" />
            Add tag
          </Button>
        </form>
      </section>

      <section className="border p-4 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
        <h2 className="h6 mb-0">Status badges</h2>
        <div className="d-flex flex-wrap gap-2">
          <Badge variant="default">Production</Badge>
          <Badge variant="secondary">Verified</Badge>
          <Badge variant="outline">Scheduled</Badge>
          <Badge variant="destructive">Degraded</Badge>
        </div>
      </section>
    </main>
  );
}
