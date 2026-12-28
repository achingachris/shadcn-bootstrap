"use client";

import { useMemo, useState } from "react";
import { Keyboard, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Separator } from "@/components/ui/separator";

const shortcuts = [
  { id: "s1", action: "Open command palette", keys: ["⌘", "K"], group: "General" },
  { id: "s2", action: "Save draft", keys: ["⌘", "S"], group: "General" },
  { id: "s3", action: "Search workspace", keys: ["/", ""], group: "General" },
  { id: "s4", action: "New document", keys: ["⌘", "N"], group: "Editing" },
  { id: "s5", action: "Bold selection", keys: ["⌘", "B"], group: "Editing" },
  { id: "s6", action: "Toggle sidebar", keys: ["⌘", "\\"], group: "Navigation" },
  { id: "s7", action: "Go to inbox", keys: ["G", "I"], group: "Navigation" },
  { id: "s8", action: "Go to settings", keys: ["G", ","], group: "Navigation" },
];

export default function Page() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return shortcuts;
    return shortcuts.filter(
      (item) =>
        item.action.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keys.join("").toLowerCase().includes(q),
    );
  }, [query]);

  const groups = [...new Set(filtered.map((item) => item.group))];

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "40rem" }}>
      <header className="mb-5">
        <p className="fg-3 small mb-1">Productivity</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Keyboard shortcuts
        </h1>
        <p className="fg-3 mb-0">Search the catalog from a dialog you can open anywhere.</p>
      </header>

      <Dialog>
        <DialogTrigger asChild>
          <Button type="button">
            <Keyboard size={16} aria-hidden="true" />
            View shortcuts
          </Button>
        </DialogTrigger>
        <DialogContent className="p-0 overflow-hidden" style={{ width: "min(100%, 32rem)" }}>
          <DialogHeader className="px-4 pt-4 pb-0">
            <DialogTitle>Keyboard shortcuts</DialogTitle>
            <DialogDescription>Filter by action, group, or key.</DialogDescription>
          </DialogHeader>
          <div className="px-4 py-3">
            <label className="visually-hidden" htmlFor="shortcut-search">
              Search shortcuts
            </label>
            <div className="position-relative">
              <Search
                size={16}
                aria-hidden="true"
                className="position-absolute top-50 translate-middle-y ms-3 fg-3"
              />
              <Input
                id="shortcut-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search shortcuts"
                className="ps-9"
                style={{ paddingInlineStart: "2.25rem" }}
              />
            </div>
          </div>
          <Separator />
          <div className="px-4 py-3 overflow-auto" role="region" aria-label="Shortcuts" tabIndex={0} style={{ maxHeight: "20rem" }}>
            {groups.length === 0 ? (
              <p className="fg-3 small mb-0">No shortcuts match "{query}".</p>
            ) : (
              groups.map((group) => (
                <div key={group} className="mb-4">
                  <p className="fg-3 small text-uppercase mb-2" style={{ letterSpacing: "0.06em" }}>
                    {group}
                  </p>
                  <ul className="list-unstyled mb-0">
                    {filtered
                      .filter((item) => item.group === group)
                      .map((item) => (
                        <li
                          key={item.id}
                          className="d-flex align-items-center justify-content-between gap-3 py-2 border-bottom"
                        >
                          <span className="small">{item.action}</span>
                          <KbdGroup>
                            {item.keys.filter(Boolean).map((key) => (
                              <Kbd key={`${item.id}-${key}`}>{key}</Kbd>
                            ))}
                          </KbdGroup>
                        </li>
                      ))}
                  </ul>
                </div>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
