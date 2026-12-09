"use client";

import { useMemo, useState } from "react";
import { Folder, FileText, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface Entry {
  id: string;
  name: string;
  kind: "folder" | "file";
  size: string;
  updated: string;
  parent: string;
}

const entries: Entry[] = [
  { id: "f1", name: "Blocks", kind: "folder", size: "—", updated: "Today", parent: "root" },
  { id: "f2", name: "Themes", kind: "folder", size: "—", updated: "Yesterday", parent: "root" },
  { id: "f3", name: "README.md", kind: "file", size: "12 KB", updated: "Today", parent: "root" },
  { id: "f4", name: "AGENTS.md", kind: "file", size: "48 KB", updated: "Today", parent: "root" },
  { id: "f5", name: "productivity-01", kind: "folder", size: "—", updated: "Today", parent: "f1" },
  { id: "f6", name: "productivity-01.json", kind: "file", size: "1 KB", updated: "Today", parent: "f1" },
  { id: "f7", name: "page.tsx", kind: "file", size: "6 KB", updated: "Today", parent: "f5" },
  { id: "f8", name: "themes.mjs", kind: "file", size: "22 KB", updated: "Mon", parent: "f2" },
];

const labels: Record<string, string> = {
  root: "Workspace",
  f1: "Blocks",
  f2: "Themes",
  f5: "productivity-01",
};

export default function Page() {
  const [folderId, setFolderId] = useState("root");
  const [selected, setSelected] = useState<string[]>([]);

  const visible = useMemo(() => entries.filter((entry) => entry.parent === folderId), [folderId]);

  const crumbs = useMemo(() => {
    const path = ["root"];
    if (folderId === "f5") path.push("f1", "f5");
    else if (folderId !== "root") path.push(folderId);
    return path;
  }, [folderId]);

  const toggle = (id: string, checked: boolean) => {
    setSelected((prev) => (checked ? [...prev, id] : prev.filter((item) => item !== id)));
  };

  const allSelected = visible.length > 0 && visible.every((entry) => selected.includes(entry.id));

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "72rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Storage</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Files
          </h1>
        </div>
        <div className="d-flex align-items-center gap-2">
          <Badge variant="outline">{selected.length} selected</Badge>
          <Button type="button" size="sm" variant="outline" disabled={selected.length === 0}>
            <Trash2 size={14} aria-hidden="true" />
            Delete
          </Button>
        </div>
      </header>

      <Breadcrumb>
        <BreadcrumbList>
          {crumbs.flatMap((crumb, index) => {
            const item = (
              <BreadcrumbItem key={crumb}>
                {index < crumbs.length - 1 ? (
                  <BreadcrumbLink
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setFolderId(crumb);
                      setSelected([]);
                    }}
                  >
                    {labels[crumb]}
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage>{labels[crumb]}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
            );
            return index < crumbs.length - 1
              ? [item, <BreadcrumbSeparator key={`${crumb}-sep`} />]
              : [item];
          })}
        </BreadcrumbList>
      </Breadcrumb>

      <div className="border overflow-x-auto" style={{ borderRadius: "var(--radius)" }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "2.5rem" }}>
                <Checkbox
                  checked={allSelected}
                  indeterminate={selected.length > 0 && !allSelected}
                  onCheckedChange={(checked) =>
                    setSelected(checked ? visible.map((entry) => entry.id) : [])
                  }
                  aria-label="Select all in folder"
                />
              </TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="fg-3 small text-center py-5">
                  This folder is empty.
                </TableCell>
              </TableRow>
            ) : (
              visible.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>
                    <Checkbox
                      checked={selected.includes(entry.id)}
                      onCheckedChange={(checked) => toggle(entry.id, checked)}
                      aria-label={`Select ${entry.name}`}
                    />
                  </TableCell>
                  <TableCell>
                    {entry.kind === "folder" ? (
                      <button
                        type="button"
                        className="border-0 bg-transparent p-0 d-inline-flex align-items-center gap-2 small fw-medium"
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                          setFolderId(entry.id);
                          setSelected([]);
                        }}
                      >
                        <Folder size={14} aria-hidden="true" />
                        {entry.name}
                      </button>
                    ) : (
                      <span className="d-inline-flex align-items-center gap-2 small">
                        <FileText size={14} aria-hidden="true" />
                        {entry.name}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="fg-3 small">{entry.size}</TableCell>
                  <TableCell className="fg-3 small">{entry.updated}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
