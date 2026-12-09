"use client";

import { useMemo, useState } from "react";
import { ExternalLink, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const corpus = [
  {
    id: "s1",
    title: "Cascade layers in Bootstrap 6",
    url: "blog.getbootstrap.com/layers",
    snippet: "Custom sits above components. Keep product CSS in the custom layer.",
  },
  {
    id: "s2",
    title: "Bridge tokens after Bootstrap",
    url: "docs/customize/tokens",
    snippet: "Unlayered :root mapping beats layered Bootstrap defaults.",
  },
  {
    id: "s3",
    title: "Form control renames",
    url: "docs/forms/overview",
    snippet: ".form-check becomes .check and .radio. Switches use .switch.",
  },
  {
    id: "s4",
    title: "Responsive utility prefix",
    url: "docs/utilities",
    snippet: "Use md:d-flex instead of d-md-flex.",
  },
];

export default function Page() {
  const [query, setQuery] = useState("bootstrap 6 tokens bridge");
  const [committed, setCommitted] = useState("bootstrap 6 tokens bridge");

  const results = useMemo(() => {
    const terms = committed.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return corpus;
    return corpus.filter((item) =>
      terms.some(
        (term) =>
          item.title.toLowerCase().includes(term) ||
          item.snippet.toLowerCase().includes(term) ||
          item.url.toLowerCase().includes(term),
      ),
    );
  }, [committed]);

  const answer =
    results.length === 0
      ? "No sources matched. Try a shorter query."
      : `Bootstrap 6 keeps product styles in @layer custom. Map shadcn colors onto --bs-* in an unlayered bridge loaded after Bootstrap, then verify light and dark. Related hits: ${results
          .slice(0, 3)
          .map((item) => item.title)
          .join("; ")}.`;

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "48rem" }}>
      <header className="mb-5">
        <p className="small fg-3 mb-1">Search</p>
        <h1 className="h2 mb-3" style={{ letterSpacing: "-0.04em" }}>
          AI search
        </h1>
        <form
          className="d-flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            setCommitted(query.trim());
          }}
        >
          <label htmlFor="ai-15-q" className="visually-hidden">
            Search query
          </label>
          <div className="position-relative flex-grow-1">
            <Search
              size={16}
              aria-hidden="true"
              className="fg-3 position-absolute"
              style={{ insetInlineStart: "0.85rem", top: "50%", transform: "translateY(-50%)" }}
            />
            <Input
              id="ai-15-q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ask or search the docs..."
              className="ps-7"
            />
          </div>
          <Button type="submit">Search</Button>
        </form>
      </header>

      <section className="border p-4 mb-5" style={{ borderRadius: "var(--radius)" }} aria-live="polite">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <h2 className="h5 mb-0">Answer</h2>
          <Badge variant="outline">AI generated</Badge>
        </div>
        <p className="mb-0" style={{ lineHeight: 1.7 }}>
          {answer}
        </p>
      </section>

      <section>
        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
          <h2 className="h6 mb-0">Sources</h2>
          <span className="small fg-3" style={{ fontVariantNumeric: "tabular-nums" }}>
            {results.length} result{results.length === 1 ? "" : "s"}
          </span>
        </div>
        <Separator className="mb-3" />
        {results.length === 0 ? (
          <p className="fg-3 mb-0" role="status">
            No sources for "{committed}".
          </p>
        ) : (
          <ol className="list-unstyled d-flex flex-column gap-3 mb-0">
            {results.map((item, index) => (
              <li key={item.id} className="d-flex flex-column gap-1">
                <div className="d-flex align-items-start justify-content-between gap-3">
                  <div>
                    <p className="mb-1 fw-medium">
                      <span className="fg-3 me-2" style={{ fontVariantNumeric: "tabular-nums" }}>
                        {index + 1}.
                      </span>
                      {item.title}
                    </p>
                    <p className="small fg-3 mb-1">{item.url}</p>
                    <p className="mb-0">{item.snippet}</p>
                  </div>
                  <Button type="button" size="icon-sm" variant="ghost" asChild aria-label={`Open ${item.title}`}>
                    <a href={`https://${item.url}`}>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </Button>
                </div>
                {index < results.length - 1 ? <Separator className="mt-3" /> : null}
              </li>
            ))}
          </ol>
        )}
      </section>
    </main>
  );
}
