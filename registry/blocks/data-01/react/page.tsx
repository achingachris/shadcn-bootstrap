"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown, ChevronLeft, ChevronRight, Columns3, Search, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Chip } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface RowData {
  id: string;
  name: string;
  owner: string;
  status: "Active" | "Paused" | "Review";
  region: string;
  mrr: number;
}

const seed: RowData[] = [
  { id: "ACC-101", name: "Northwind Health", owner: "Amara Osei", status: "Active", region: "us-east", mrr: 4800 },
  { id: "ACC-102", name: "Kestrel Labs", owner: "Noah Kim", status: "Active", region: "eu-west", mrr: 2100 },
  { id: "ACC-103", name: "Solstice Freight", owner: "Priya Nair", status: "Review", region: "us-west", mrr: 3400 },
  { id: "ACC-104", name: "Veridian Media", owner: "Claire Dubois", status: "Paused", region: "eu-west", mrr: 950 },
  { id: "ACC-105", name: "Alder & Pine", owner: "Tomasz Kowalski", status: "Active", region: "ap-south", mrr: 6200 },
  { id: "ACC-106", name: "Mariner Robotics", owner: "Amara Osei", status: "Review", region: "us-east", mrr: 5100 },
  { id: "ACC-107", name: "Harbor Grid", owner: "Priya Nair", status: "Active", region: "eu-west", mrr: 2900 },
  { id: "ACC-108", name: "Cinder Analytics", owner: "Noah Kim", status: "Paused", region: "us-west", mrr: 1400 },
];

export default function Page() {
  const [rows, setRows] = useState(seed);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"All" | RowData["status"]>("All");
  const [sortBy, setSortBy] = useState<"name" | "mrr">("mrr");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [selected, setSelected] = useState<string[]>([]);
  const [showRegion, setShowRegion] = useState(true);
  const [showOwner, setShowOwner] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows
      .filter((r) => (status === "All" || r.status === status) && (!q || r.name.toLowerCase().includes(q) || r.id.toLowerCase().includes(q)))
      .sort((a, b) => {
        const cmp = sortBy === "mrr" ? a.mrr - b.mrr : a.name.localeCompare(b.name);
        return sortDir === "asc" ? cmp : -cmp;
      });
  }, [rows, query, status, sortBy, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const toggleSort = (col: "name" | "mrr") => {
    if (sortBy === col) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortBy(col);
      setSortDir("asc");
    }
  };

  const allPageSelected = pageRows.length > 0 && pageRows.every((r) => selected.includes(r.id));

  const toggleAll = (checked: boolean) => {
    const ids = pageRows.map((r) => r.id);
    setSelected((prev) => (checked ? Array.from(new Set([...prev, ...ids])) : prev.filter((id) => !ids.includes(id))));
  };

  const archiveSelected = () => {
    setRows((prev) => prev.filter((r) => !selected.includes(r.id)));
    setSelected([]);
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "74rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Accounts</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Data table
          </h1>
        </div>
        <div className="d-flex flex-wrap align-items-center gap-2">
          <Button type="button" size="sm" variant={showOwner ? "secondary" : "outline"} aria-pressed={showOwner} onClick={() => setShowOwner((v) => !v)}>
            <Columns3 size={14} aria-hidden="true" />
            Owner
          </Button>
          <Button type="button" size="sm" variant={showRegion ? "secondary" : "outline"} aria-pressed={showRegion} onClick={() => setShowRegion((v) => !v)}>
            <Columns3 size={14} aria-hidden="true" />
            Region
          </Button>
        </div>
      </header>

      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <InputGroup style={{ maxWidth: "18rem" }}>
          <InputGroupAddon>
            <Search size={14} aria-hidden="true" />
          </InputGroupAddon>
          <Input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search accounts..."
            aria-label="Search accounts"
          />
        </InputGroup>

        <div className="d-flex flex-wrap gap-2" role="group" aria-label="Filter by status">
          {(["All", "Active", "Review", "Paused"] as const).map((s) => (
            <Chip
              key={s}
              variant="outline"
              pressed={status === s}
              onPressedChange={() => {
                setStatus(s);
                setPage(1);
              }}
            >
              {s}
            </Chip>
          ))}
        </div>
      </div>

      {selected.length > 0 ? (
        <div className="bg-1 border px-3 py-2 d-flex flex-wrap align-items-center justify-content-between gap-2 small" style={{ borderRadius: "var(--radius)" }}>
          <span className="fw-medium">{selected.length} selected</span>
          <div className="d-flex gap-2">
            <Button type="button" size="sm" variant="outline" onClick={() => setSelected([])}>
              Clear selection
            </Button>
            <Button type="button" size="sm" variant="destructive" onClick={archiveSelected}>
              <Trash2 size={14} aria-hidden="true" />
              Remove selected
            </Button>
          </div>
        </div>
      ) : null}

      <div className="border" style={{ borderRadius: "var(--radius)" }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "2.5rem" }}>
                <Checkbox checked={allPageSelected} onCheckedChange={(c) => toggleAll(Boolean(c))} aria-label="Select visible rows" />
              </TableHead>
              <TableHead>ID</TableHead>
              <TableHead>
                <Button type="button" onClick={() => toggleSort("name")} variant="ghost" size="sm" className="p-0 d-inline-flex align-items-center gap-1 fw-medium">
                  Account
                  <ArrowUpDown size={13} aria-hidden="true" />
                </Button>
              </TableHead>
              {showOwner ? <TableHead>Owner</TableHead> : null}
              {showRegion ? <TableHead>Region</TableHead> : null}
              <TableHead>Status</TableHead>
              <TableHead className="text-end">
                <Button type="button" onClick={() => toggleSort("mrr")} variant="ghost" size="sm" className="p-0 d-inline-flex align-items-center gap-1 fw-medium">
                  MRR
                  <ArrowUpDown size={13} aria-hidden="true" />
                </Button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageRows.map((row) => (
              <TableRow key={row.id}>
                <TableCell>
                  <Checkbox
                    checked={selected.includes(row.id)}
                    onCheckedChange={(checked) =>
                      setSelected((prev) => (checked ? [...prev, row.id] : prev.filter((id) => id !== row.id)))
                    }
                    aria-label={`Select ${row.name}`}
                  />
                </TableCell>
                <TableCell className="font-monospace small fg-3">{row.id}</TableCell>
                <TableCell className="fw-medium">{row.name}</TableCell>
                {showOwner ? <TableCell className="small">{row.owner}</TableCell> : null}
                {showRegion ? <TableCell className="font-monospace small fg-3">{row.region}</TableCell> : null}
                <TableCell>
                  <Badge variant={row.status === "Active" ? "secondary" : row.status === "Review" ? "default" : "outline"}>{row.status}</Badge>
                </TableCell>
                <TableCell className="text-end font-monospace">${row.mrr.toLocaleString("en-US")}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <footer className="d-flex flex-wrap align-items-center justify-content-between gap-2 small fg-3">
        <span>
          Showing {pageRows.length} of {filtered.length} accounts · Page {currentPage} of {totalPages}
        </span>
        <div className="d-flex gap-2">
          <Button type="button" size="sm" variant="outline" disabled={currentPage <= 1} onClick={() => setPage((p) => p - 1)}>
            <ChevronLeft size={14} aria-hidden="true" />
            Previous
          </Button>
          <Button type="button" size="sm" variant="outline" disabled={currentPage >= totalPages} onClick={() => setPage((p) => p + 1)}>
            Next
            <ChevronRight size={14} aria-hidden="true" />
          </Button>
        </div>
      </footer>
    </main>
  );
}
