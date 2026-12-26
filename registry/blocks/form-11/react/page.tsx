"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";

const catalog = [
  { group: "Components", items: ["Button", "Calendar", "Combobox", "Date picker", "Field", "Input"] },
  { group: "Blocks", items: ["Login form", "Dashboard chart", "Sidebar nav", "Settings profile"] },
  { group: "Docs", items: ["Installation", "Theming", "Bootstrap coverage", "Charts guide"] },
];

function highlight(text: string, query: string) {
  if (!query) return text;
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index < 0) return text;
  return (
    <>
      {text.slice(0, index)}
      <mark className="bg-subtle-warning px-0">{text.slice(index, index + query.length)}</mark>
      {text.slice(index + query.length)}
    </>
  );
}

export default function Page() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string | null>(null);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => !q || item.toLowerCase().includes(q)),
      }))
      .filter((group) => group.items.length > 0);
  }, [query]);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style={{ maxWidth: "32rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Autocomplete
        </h1>
        <p className="fg-3 mb-0">Suggestions group by type and highlight the match.</p>
      </header>

      <div className="position-relative">
        <InputGroup>
          <InputGroupAddon>
            <Search size={14} aria-hidden="true" />
          </InputGroupAddon>
          <Input
            aria-label="Search catalog"
            aria-autocomplete="list"
            aria-controls={groups.length > 0 && query.trim() ? "suggest-list" : undefined}
            placeholder="Search components, blocks, docs"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(null);
            }}
          />
        </InputGroup>

        {query.trim() && groups.length === 0 ? (
          <p className="small fg-3 border mt-2 mb-0 px-4 py-3" style={{ borderRadius: "var(--radius)" }} role="status">
            {`No matches for "${query.trim()}".`}
          </p>
        ) : null}

        {query.trim() && groups.length > 0 ? (
          <div
            id="suggest-list"
            role="listbox"
            aria-label="Suggestions"
            className="border mt-2 p-2"
            style={{ borderRadius: "var(--radius)" }}
          >
            {groups.map((group) => (
              <div key={group.group} className="mb-2" role="group" aria-labelledby={`suggest-${group.group.toLowerCase()}`}>
                <p
                  id={`suggest-${group.group.toLowerCase()}`}
                  className="small fg-3 text-uppercase px-2 mb-1"
                  style={{ letterSpacing: "0.06em" }}
                >
                  {group.group}
                </p>
                {group.items.map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="option"
                    aria-selected={active === item}
                    className={`w-100 text-start border-0 py-2 px-2 ${active === item ? "bg-1" : "bg-transparent"}`}
                    style={{ borderRadius: "var(--radius)", cursor: "pointer" }}
                    onClick={() => {
                      setActive(item);
                      setQuery(item);
                    }}
                  >
                    {highlight(item, query.trim())}
                  </button>
                ))}
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {active ? (
        <p className="small mb-0" role="status">
          Selected: <span className="fw-medium">{active}</span>
        </p>
      ) : null}
    </main>
  );
}
