"use client";

import { useMemo, useState } from "react";

import { Chip, ChipRemove } from "@/components/ui/chip";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const suggestions = ["forms", "accessibility", "bootstrap", "charts", "blocks", "theming", "react", "tokens"];

export default function Page() {
  const [tags, setTags] = useState(["forms", "accessibility"]);
  const [draft, setDraft] = useState("");

  const available = useMemo(
    () =>
      suggestions.filter(
        (tag) =>
          !tags.includes(tag) &&
          (!draft.trim() || tag.toLowerCase().includes(draft.trim().toLowerCase())),
      ),
    [tags, draft],
  );

  const add = (tag: string) => {
    const next = tag.trim().toLowerCase();
    if (!next || tags.includes(next)) return;
    setTags((prev) => [...prev, next]);
    setDraft("");
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "32rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Tags
        </h1>
        <p className="fg-3 mb-0">Add from suggestions or type a new tag and press Enter.</p>
      </header>

      <Field>
        <FieldLabel htmlFor="tag-input">Post tags</FieldLabel>
        <div
          className="border p-2 d-flex flex-wrap align-items-center gap-2"
          style={{ borderRadius: "var(--radius)" }}
        >
          {tags.map((tag) => (
            <Chip key={tag} variant="outline">
              {tag}
              <ChipRemove aria-label={`Remove ${tag}`} onClick={() => setTags((prev) => prev.filter((t) => t !== tag))} />
            </Chip>
          ))}
          <Input
            id="tag-input"
            className="border-0 shadow-none flex-grow-1"
            style={{ minWidth: "8rem", width: "auto" }}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                add(draft);
              }
              if (e.key === "Backspace" && !draft && tags.length) {
                setTags((prev) => prev.slice(0, -1));
              }
            }}
            placeholder={tags.length ? "Add another" : "Add a tag"}
          />
        </div>
        <FieldDescription>Enter adds · Backspace removes the last tag.</FieldDescription>
      </Field>

      {available.length > 0 ? (
        <section>
          <h2 className="h6 mb-2">Suggestions</h2>
          <div className="d-flex flex-wrap gap-2">
            {available.map((tag) => (
              <Chip key={tag} variant="outline" pressed={false} onPressedChange={() => add(tag)}>
                {tag}
              </Chip>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
