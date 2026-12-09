"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const terms = [
  { term: "Accent", definition: "A single color used for emphasis. Prefer one accent per surface." },
  { term: "Bridge", definition: "The map from shadcn tokens onto Bootstrap's --bs-* variables." },
  { term: "Cascade layer", definition: "Bootstrap 6's layer order. Custom styles sit in @layer custom." },
  { term: "Figure", definition: "An image with a caption that can stand in a table of figures." },
  { term: "Glyph", definition: "A single character shape in a font; not the same as a code point." },
  { term: "Hairline", definition: "A 1px rule used to divide sections without a filled card." },
  { term: "Measure", definition: "The line length of a reading column, usually 60 to 75 characters." },
  { term: "Prose", definition: "Bootstrap's .prose class for long-form HTML without per-tag classes." },
  { term: "Radius", definition: "Corner rounding from the theme. Keep it consistent across controls." },
  { term: "Token", definition: "A named design value (color, radius, font) rather than a raw hex or rem." },
];

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function Page() {
  const [query, setQuery] = useState("");
  const [letter, setLetter] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((entry) => {
      const matchesQuery =
        !q ||
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q);
      const matchesLetter = !letter || entry.term[0]?.toUpperCase() === letter;
      return matchesQuery && matchesLetter;
    });
  }, [query, letter]);

  const present = new Set(terms.map((entry) => entry.term[0]?.toUpperCase()));

  return (
    <section className="px-7 py-11">
      <div className="mx-auto d-flex flex-column gap-5" style={{ maxWidth: "44rem" }}>
        <header>
          <h1 className="h2 mb-2" style={{ letterSpacing: "-0.03em" }}>
            Glossary
          </h1>
          <p className="fg-3 mb-0">Search the list, or jump by letter. Empty letters stay disabled.</p>
        </header>

        <Field>
          <FieldLabel htmlFor="glossary-search">Search terms</FieldLabel>
          <div className="position-relative">
            <Search
              size={16}
              className="position-absolute top-50 translate-middle-y ms-3 fg-3"
              aria-hidden="true"
            />
            <Input
              id="glossary-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Accent, measure, token…"
              className="ps-9"
              style={{ paddingInlineStart: "2.5rem" }}
            />
          </div>
        </Field>

        <nav aria-label="A to Z index">
          <ul className="list-unstyled d-flex flex-wrap gap-1 mb-0">
            {alphabet.map((char) => {
              const enabled = present.has(char);
              const active = letter === char;
              return (
                <li key={char}>
                  <Button
                    type="button"
                    size="sm"
                    variant={active ? "default" : "outline"}
                    disabled={!enabled}
                    aria-pressed={active}
                    onClick={() => setLetter((current) => (current === char ? null : char))}
                  >
                    {char}
                  </Button>
                </li>
              );
            })}
          </ul>
        </nav>

        <Separator />

        {filtered.length === 0 ? (
          <p className="fg-3 mb-0" role="status">
            No terms match that search.
          </p>
        ) : (
          <dl className="d-flex flex-column gap-4 mb-0">
            {filtered.map((entry) => (
              <div key={entry.term} className="border-bottom pb-4">
                <dt className="fw-semibold mb-1">{entry.term}</dt>
                <dd className="mb-0 fg-3">{entry.definition}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
