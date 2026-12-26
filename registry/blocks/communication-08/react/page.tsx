"use client";

import { useMemo, useState } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

const people = [
  { id: "p1", name: "Elena Voss", handle: "elena", initials: "EV", role: "Design" },
  { id: "p2", name: "Mei Lin", handle: "mei", initials: "ML", role: "Product" },
  { id: "p3", name: "Samir Rahman", handle: "samir", initials: "SR", role: "Engineering" },
  { id: "p4", name: "Jon Park", handle: "jon", initials: "JP", role: "Docs" },
];

export default function Page() {
  const [value, setValue] = useState("Can @");
  const [activeIndex, setActiveIndex] = useState(0);

  const [dismissed, setDismissed] = useState(false);

  const mentionQuery = useMemo(() => {
    const match = value.match(/@([\w.-]*)$/);
    return match ? match[1].toLowerCase() : null;
  }, [value]);

  const suggestions = useMemo(() => {
    if (mentionQuery === null || dismissed) return [];
    return people.filter(
      (p) => p.handle.includes(mentionQuery) || p.name.toLowerCase().includes(mentionQuery),
    );
  }, [mentionQuery, dismissed]);

  const insertMention = (handle: string) => {
    setValue((prev) => prev.replace(/@([\w.-]*)$/, `@${handle} `));
    setActiveIndex(0);
  };

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "36rem" }}>
      <header className="mb-4">
        <p className="fg-3 small mb-1">Composer</p>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>Mention people</h1>
      </header>

      <form
        className="d-flex flex-column gap-3 position-relative"
        onSubmit={(e) => e.preventDefault()}
      >
        <Field>
          <FieldLabel htmlFor="mention-note">Note</FieldLabel>
          <Textarea
            id="mention-note"
            rows={4}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setActiveIndex(0);
              setDismissed(false);
            }}
            aria-autocomplete="list"
            aria-controls={suggestions.length ? "mention-list" : undefined}
            aria-activedescendant={suggestions.length ? `mention-${suggestions[activeIndex].id}` : undefined}
            onKeyDown={(e) => {
              if (!suggestions.length) return;
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIndex((i) => (i + 1) % suggestions.length);
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIndex((i) => (i - 1 + suggestions.length) % suggestions.length);
              } else if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                insertMention(suggestions[activeIndex].handle);
              } else if (e.key === "Escape") {
                setDismissed(true);
              }
            }}
          />
        </Field>

        {suggestions.length > 0 ? (
          <div
            id="mention-list"
            role="listbox"
            aria-label="People"
            className="border bg-body shadow-sm p-1 position-absolute w-100"
            style={{ top: "100%", zIndex: 2, borderRadius: "var(--radius)" }}
          >
            {suggestions.map((p, i) => (
              <button
                key={p.id}
                id={`mention-${p.id}`}
                type="button"
                role="option"
                aria-selected={i === activeIndex}
                tabIndex={-1}
                className="w-100 border-0 text-start d-flex align-items-center gap-3 px-2 py-2"
                style={{
                  background: i === activeIndex ? "var(--muted)" : "transparent",
                  color: "var(--foreground)",
                  borderRadius: "calc(var(--radius) - 2px)",
                  cursor: "pointer",
                }}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => insertMention(p.handle)}
              >
                <Avatar><AvatarFallback>{p.initials}</AvatarFallback></Avatar>
                <span className="min-w-0">
                  <span className="d-block fw-medium small">{p.name}</span>
                  <span className="fg-3" style={{ fontSize: "0.75rem" }}>@{p.handle} · {p.role}</span>
                </span>
              </button>
            ))}
          </div>
        ) : null}

        <Button type="submit" className="align-self-start">Share note</Button>
      </form>
    </main>
  );
}
