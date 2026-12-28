"use client";

import { useState } from "react";
import { Clock, Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const initialRecent = ["invoice template", "sidebar nav", "password strength", "date range"];

export default function Page() {
  const [scope, setScope] = useState("all");
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState(initialRecent);
  const [last, setLast] = useState<string | null>(null);

  const runSearch = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setLast(`${scope}: ${trimmed}`);
    setRecent((prev) => [trimmed, ...prev.filter((item) => item !== trimmed)].slice(0, 6));
    setQuery("");
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "36rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Search
        </h1>
        <p className="fg-3 mb-0">Scope the query, then pick a recent search.</p>
      </header>

      <form
        className="d-flex flex-column gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          runSearch(query);
        }}
      >
        <div className="d-flex flex-wrap gap-2">
          <Select value={scope} onValueChange={setScope}>
            <SelectTrigger aria-label="Search scope" className="w-auto">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="docs">Docs</SelectItem>
              <SelectItem value="blocks">Blocks</SelectItem>
              <SelectItem value="components">Components</SelectItem>
            </SelectContent>
          </Select>
          <InputGroup className="flex-grow-1">
            <InputGroupAddon>
              <Search size={14} aria-hidden="true" />
            </InputGroupAddon>
            <Input
              aria-label="Search query"
              placeholder="Search the library"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </InputGroup>
          <Button type="submit">Search</Button>
        </div>
      </form>

      {last ? (
        <p className="small mb-0" role="status">
          Last search: <span className="fw-medium">{last}</span>
        </p>
      ) : null}

      <section>
        <div className="d-flex align-items-center justify-content-between mb-2">
          <h2 className="h6 mb-0">Recent</h2>
          <Button type="button" size="sm" variant="ghost" onClick={() => setRecent([])} disabled={!recent.length}>
            Clear
          </Button>
        </div>
        {recent.length === 0 ? (
          <p className="fg-3 small mb-0">No recent searches.</p>
        ) : (
          <ul className="list-unstyled mb-0 d-flex flex-column">
            {recent.map((item) => (
              <li key={item} className="d-flex align-items-center gap-2 border-bottom py-2">
                <Clock size={14} className="fg-3" aria-hidden="true" />
                <Button
                  type="button"
                  variant="link"
                  className="p-0 text-decoration-none flex-grow-1 text-start"
                  onClick={() => runSearch(item)}
                >
                  {item}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-label={`Remove ${item}`}
                  onClick={() => setRecent((prev) => prev.filter((r) => r !== item))}
                >
                  <X size={14} aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
