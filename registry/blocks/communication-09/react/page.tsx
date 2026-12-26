"use client";

import { useState } from "react";
import { SmilePlus } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const picker = [
  { id: "thumb", label: "Thumbs up", glyph: "👍" },
  { id: "heart", label: "Heart", glyph: "❤️" },
  { id: "eyes", label: "Eyes", glyph: "👀" },
  { id: "party", label: "Party", glyph: "🎉" },
  { id: "check", label: "Check", glyph: "✅" },
];

export default function Page() {
  const [counts, setCounts] = useState<Record<string, number>>({ thumb: 4, heart: 2, eyes: 1 });
  const [mine, setMine] = useState<Record<string, boolean>>({ thumb: true });
  const [open, setOpen] = useState(false);

  const toggle = (id: string) => {
    setMine((prev) => {
      const next = !prev[id];
      setCounts((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + (next ? 1 : -1)) }));
      return { ...prev, [id]: next };
    });
    setOpen(false);
  };

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "32rem" }}>
      <h1 className="visually-hidden">Status update</h1>
      <Card>
        <CardHeader>
          <div className="d-flex align-items-center gap-3 mb-2">
            <Avatar><AvatarFallback>SR</AvatarFallback></Avatar>
            <div>
              <CardTitle className="h6 mb-0">Samir Rahman</CardTitle>
              <CardDescription className="mb-0">Posted a status update</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="d-flex flex-column gap-3">
          <p className="mb-0" style={{ lineHeight: 1.55 }}>
            Staging is green on the EU cluster. Smoke tests passed for the region selector.
          </p>

          <div className="d-flex flex-wrap align-items-center gap-2 position-relative">
            {Object.entries(counts)
              .filter(([, n]) => n > 0)
              .map(([id, n]) => {
                const item = picker.find((p) => p.id === id);
                if (!item) return null;
                return (
                  <Button
                    key={id}
                    type="button"
                    size="sm"
                    variant={mine[id] ? "default" : "outline"}
                    aria-pressed={!!mine[id]}
                    onClick={() => toggle(id)}
                  >
                    <span aria-hidden="true">{item.glyph}</span>
                    <span>{n}</span>
                    <span className="visually-hidden">{item.label}</span>
                  </Button>
                );
              })}
            <Button type="button" size="sm" variant="ghost" aria-expanded={open} aria-label="Add reaction" onClick={() => setOpen((v) => !v)}>
              <SmilePlus size={16} aria-hidden="true" />
            </Button>
            {open ? (
              <div
                role="listbox"
                aria-label="Reaction picker"
                className="position-absolute border bg-body p-2 d-flex gap-1 shadow-sm"
                style={{ bottom: "calc(100% + 0.5rem)", insetInlineStart: 0, borderRadius: "var(--radius)", zIndex: 2 }}
              >
                {picker.map((p) => (
                  <Button key={p.id} type="button" size="icon-sm" variant="ghost" aria-label={p.label} onClick={() => toggle(p.id)}>
                    <span aria-hidden="true">{p.glyph}</span>
                  </Button>
                ))}
              </div>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
