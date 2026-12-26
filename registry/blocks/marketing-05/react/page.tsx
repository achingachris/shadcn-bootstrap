"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

const quotes = [
  ["We stopped keeping the plan in three tools. The review happens where the work is.", "Amina Okonkwo", "Northwind"],
  ["The weekly note replaced a meeting. My team got the hour back.", "Jordan Kim", "Lumen"],
  ["I can see what shipped without asking.", "Mei Lin", "Harbor"],
  ["Setup took an afternoon. The first project was the one we were already late on.", "Samir Rahman", "Parcel"],
];

export default function Page() {
  const [index, setIndex] = useState(0);
  const [text, name, org] = quotes[index];

  return (
    <section className="d-flex flex-column gap-5 px-7 py-11" style={{ maxWidth: "46rem" }}>
      <blockquote className="mb-0" style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", letterSpacing: "-0.04em", lineHeight: 1.15, fontWeight: 600 }}>
        {text}
      </blockquote>
      <div className="d-flex flex-wrap gap-2" role="tablist" aria-label="Customers">
        {quotes.map((quote, quoteIndex) => {
          const selected = quoteIndex === index;
          return (
            <Button
              key={quote[1]}
              type="button"
              role="tab"
              aria-selected={selected}
              variant="ghost"
              size="sm"
              style={{
                cursor: "pointer",
                background: selected ? "var(--foreground)" : "transparent",
                color: selected ? "var(--background)" : "var(--foreground)",
                border: "1px solid var(--border)",
              }}
              onClick={() => setIndex(quoteIndex)}
            >
              {quote[1]}
            </Button>
          );
        })}
      </div>
      <p className="fg-3 mb-0">
        {name}, {org}. {index + 1} of {quotes.length}
      </p>
    </section>
  );
}
