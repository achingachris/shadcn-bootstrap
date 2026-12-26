"use client";

import { useState } from "react";
import { ExternalLink, RefreshCw } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Status = "Ready" | "Building" | "Error" | "Canceled";

interface Deployment {
  id: string;
  env: string;
  status: Status;
  commit: string;
  message: string;
  author: string;
  duration: string;
  when: string;
}

const seed: Deployment[] = [
  {
    id: "d1",
    env: "Production",
    status: "Ready",
    commit: "a91c2e4",
    message: "feat(blocks): productivity set",
    author: "Amara",
    duration: "41s",
    when: "8m ago",
  },
  {
    id: "d2",
    env: "Preview",
    status: "Building",
    commit: "7fb31aa",
    message: "fix(docs): calendar booking copy",
    author: "Noah",
    duration: "-",
    when: "Just now",
  },
  {
    id: "d3",
    env: "Preview",
    status: "Ready",
    commit: "c4e0192",
    message: "chore: regenerate chart examples",
    author: "Priya",
    duration: "38s",
    when: "1h ago",
  },
  {
    id: "d4",
    env: "Production",
    status: "Error",
    commit: "55d0bc1",
    message: "feat(cli): draft add command",
    author: "Claire",
    duration: "1m 12s",
    when: "Yesterday",
  },
  {
    id: "d5",
    env: "Staging",
    status: "Canceled",
    commit: "9aa1ef0",
    message: "wip: incident timeline",
    author: "Amara",
    duration: "12s",
    when: "Yesterday",
  },
];

const statusVariant: Record<Status, "default" | "secondary" | "destructive" | "outline"> = {
  Ready: "secondary",
  Building: "outline",
  Error: "destructive",
  Canceled: "outline",
};

export default function Page() {
  const [filter, setFilter] = useState<"All" | Status>("All");
  const visible = seed.filter((row) => filter === "All" || row.status === filter);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "74rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">shadcn-bootstrap</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Deployments
          </h1>
        </div>
        <div className="d-flex flex-wrap gap-2">
          {(["All", "Ready", "Building", "Error", "Canceled"] as const).map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={filter === item ? "secondary" : "outline"}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </Button>
          ))}
          <Button type="button" size="sm" variant="outline">
            <RefreshCw size={14} aria-hidden="true" />
            Refresh
          </Button>
        </div>
      </header>

      <div className="border overflow-x-auto" style={{ borderRadius: "var(--radius)" }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Status</TableHead>
              <TableHead>Environment</TableHead>
              <TableHead>Commit</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>When</TableHead>
              <TableHead className="text-end">Open</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="fg-3 small text-center py-5">
                  No deployments for this filter.
                </TableCell>
              </TableRow>
            ) : (
              visible.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>
                    <Badge variant={statusVariant[row.status]}>{row.status}</Badge>
                  </TableCell>
                  <TableCell>{row.env}</TableCell>
                  <TableCell>
                    <div className="d-flex flex-column">
                      <span className="font-monospace small">{row.commit}</span>
                      <span className="fg-3" style={{ fontSize: "0.75rem" }}>
                        {row.message} · {row.author}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="font-monospace small">{row.duration}</TableCell>
                  <TableCell className="fg-3 small">{row.when}</TableCell>
                  <TableCell className="text-end">
                    <Button type="button" size="icon-sm" variant="ghost" aria-label={`Open deployment ${row.commit}`}>
                      <ExternalLink size={14} aria-hidden="true" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
