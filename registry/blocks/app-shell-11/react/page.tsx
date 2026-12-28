"use client";

import { useState } from "react";
import { RotateCcw, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Chip, ChipRemove } from "@/components/ui/chip";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export default function Page() {
  const [filters, setFilters] = useState(["Status: Archived", "Owner: Mei Lin", "Query: \"quarterly\""]);

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7">
      <div className="w-100 d-flex flex-column gap-4" style={{ maxWidth: "38rem" }}>
        {filters.length > 0 ? (
          <div className="d-flex flex-wrap align-items-center gap-2">
            <span className="fg-3 small">Active filters:</span>
            {filters.map((filter) => (
              <Chip key={filter} variant="outline">
                {filter}
                <ChipRemove
                  aria-label={`Remove ${filter}`}
                  onClick={() => setFilters((current) => current.filter((item) => item !== filter))}
                />
              </Chip>
            ))}
          </div>
        ) : null}

        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Search size={20} aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle asChild>
              <h1>
                {filters.length === 0 ? "Filters cleared" : "No matching records"}
              </h1>
            </EmptyTitle>
            <EmptyDescription>
              {filters.length === 0
                ? "All 42 project briefs are now visible again."
                : "Try removing a filter or checking for typos in your search query."}
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            {filters.length > 0 ? (
              <Button type="button" variant="outline" onClick={() => setFilters([])}>
                <RotateCcw size={14} aria-hidden="true" />
                Reset all filters
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                onClick={() => setFilters(["Status: Archived", "Owner: Mei Lin", "Query: \"quarterly\""])}
              >
                Restore sample filters
              </Button>
            )}
          </EmptyContent>
        </Empty>
      </div>
    </main>
  );
}
