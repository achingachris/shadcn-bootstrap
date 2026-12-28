"use client";

import { useState } from "react";
import { Bookmark, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Chip, ChipRemove } from "@/components/ui/chip";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Filter = { id: string; label: string };

const views = [
  { id: "mine", label: "Assigned to me", filters: [{ id: "assignee", label: "Assignee: You" }] },
  {
    id: "bugs",
    label: "Open bugs",
    filters: [
      { id: "type", label: "Type: Bug" },
      { id: "status", label: "Status: Open" },
    ],
  },
];

export default function Page() {
  const [filters, setFilters] = useState<Filter[]>([
    { id: "status", label: "Status: Open" },
    { id: "priority", label: "Priority: High" },
  ]);
  const [activeView, setActiveView] = useState<string | null>(null);

  const addFilter = (value: string) => {
    const labels: Record<string, string> = {
      assignee: "Assignee: You",
      type: "Type: Bug",
      label: "Label: forms",
    };
    if (!value || filters.some((f) => f.id === value)) return;
    setFilters((prev) => [...prev, { id: value, label: labels[value] }]);
    setActiveView(null);
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "48rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Issues
        </h1>
        <p className="fg-3 mb-0">Chip filters and saved views share the same bar.</p>
      </header>

      <div className="d-flex flex-wrap align-items-center gap-2">
        <Select onValueChange={addFilter}>
          <SelectTrigger aria-label="Add filter" className="w-auto">
            <Plus size={14} aria-hidden="true" />
            <SelectValue placeholder="Add filter" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="assignee">Assignee</SelectItem>
            <SelectItem value="type">Type</SelectItem>
            <SelectItem value="label">Label</SelectItem>
          </SelectContent>
        </Select>

        {filters.map((filter) => (
          <Chip key={filter.id} variant="outline">
            {filter.label}
            <ChipRemove
              aria-label={`Remove ${filter.label}`}
              onClick={() => {
                setFilters((prev) => prev.filter((f) => f.id !== filter.id));
                setActiveView(null);
              }}
            />
          </Chip>
        ))}

        {filters.length > 0 ? (
          <Button type="button" size="sm" variant="ghost" onClick={() => { setFilters([]); setActiveView(null); }}>
            Clear
          </Button>
        ) : null}
      </div>

      <section>
        <h2 className="h6 mb-2">Saved views</h2>
        <div className="d-flex flex-wrap gap-2">
          {views.map((view) => (
            <Button
              key={view.id}
              type="button"
              size="sm"
              variant={activeView === view.id ? "default" : "outline"}
              aria-pressed={activeView === view.id}
              onClick={() => {
                setActiveView(view.id);
                setFilters(view.filters);
              }}
            >
              <Bookmark size={14} aria-hidden="true" />
              {view.label}
            </Button>
          ))}
        </div>
      </section>

      <p className="small fg-3 mb-0" role="status">
        Showing issues matching {filters.length || "no"} {filters.length === 1 ? "filter" : "filters"}.
      </p>
    </main>
  );
}
