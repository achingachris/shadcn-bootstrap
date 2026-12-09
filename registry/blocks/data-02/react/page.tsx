"use client";

import { Fragment, useState } from "react";
import { Check, ChevronDown, ChevronRight, Pencil, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface FlagRow {
  key: string;
  rollout: number;
  owner: string;
  updated: string;
  notes: string;
}

const seed: FlagRow[] = [
  { key: "checkout.express_ach", rollout: 100, owner: "Billing", updated: "2h ago", notes: "Enabled for all US accounts after latency check." },
  { key: "editor.realtime_cursors", rollout: 45, owner: "Workspace", updated: "Yesterday", notes: "Gradual ramp across Team and Enterprise tiers." },
  { key: "webhooks.batch_v2", rollout: 15, owner: "Platform", updated: "3d ago", notes: "Canary testing in eu-west before global rollout." },
  { key: "search.semantic_rank", rollout: 0, owner: "Core", updated: "1w ago", notes: "Holding for index rebuild on Sunday." },
];

export default function Page() {
  const [rows, setRows] = useState(seed);
  const [expanded, setExpanded] = useState<string | null>("checkout.express_ach");
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [draftRollout, setDraftRollout] = useState("");
  const [draftOwner, setDraftOwner] = useState("");

  const startEdit = (row: FlagRow) => {
    setEditingKey(row.key);
    setDraftRollout(String(row.rollout));
    setDraftOwner(row.owner);
  };

  const saveEdit = (key: string) => {
    const pct = Math.min(100, Math.max(0, Number(draftRollout) || 0));
    setRows((prev) => prev.map((r) => (r.key === key ? { ...r, rollout: pct, owner: draftOwner || r.owner, updated: "Just now" } : r)));
    setEditingKey(null);
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "68rem" }}>
      <header>
        <p className="fg-3 small mb-1">Feature flags</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Expandable rows and inline edit
        </h1>
      </header>

      <div className="border" style={{ borderRadius: "var(--radius)" }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "2.5rem" }} />
              <TableHead>Flag key</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead className="text-end">Rollout</TableHead>
              <TableHead>Updated</TableHead>
              <TableHead className="text-end">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => {
              const isOpen = expanded === row.key;
              const isEditing = editingKey === row.key;
              return (
                <Fragment key={row.key}>
                  <TableRow>
                    <TableCell>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-expanded={isOpen}
                        aria-label={`Expand ${row.key}`}
                        onClick={() => setExpanded(isOpen ? null : row.key)}
                      >
                        {isOpen ? <ChevronDown size={14} aria-hidden="true" /> : <ChevronRight size={14} aria-hidden="true" />}
                      </Button>
                    </TableCell>
                    <TableCell className="font-monospace small fw-medium">{row.key}</TableCell>
                    <TableCell>
                      {isEditing ? (
                        <Input value={draftOwner} onChange={(e) => setDraftOwner(e.target.value)} aria-label="Owner" style={{ maxWidth: "9rem" }} />
                      ) : (
                        <Badge variant="outline">{row.owner}</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-end font-monospace">
                      {isEditing ? (
                        <Input
                          type="number"
                          min={0}
                          max={100}
                          value={draftRollout}
                          onChange={(e) => setDraftRollout(e.target.value)}
                          aria-label="Rollout percentage"
                          className="ms-auto"
                          style={{ maxWidth: "5.5rem" }}
                        />
                      ) : (
                        `${row.rollout}%`
                      )}
                    </TableCell>
                    <TableCell className="fg-3 small">{row.updated}</TableCell>
                    <TableCell className="text-end">
                      {isEditing ? (
                        <div className="d-inline-flex gap-1">
                          <Button type="button" size="icon-sm" onClick={() => saveEdit(row.key)} aria-label="Save row">
                            <Check size={14} aria-hidden="true" />
                          </Button>
                          <Button type="button" size="icon-sm" variant="outline" onClick={() => setEditingKey(null)} aria-label="Cancel edit">
                            <X size={14} aria-hidden="true" />
                          </Button>
                        </div>
                      ) : (
                        <Button type="button" size="sm" variant="ghost" onClick={() => startEdit(row)}>
                          <Pencil size={13} aria-hidden="true" />
                          Edit
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                  {isOpen ? (
                    <TableRow className="bg-1">
                      <TableCell colSpan={6} className="small fg-3">
                        <strong className="fg-body">Release note:</strong> {row.notes}
                      </TableCell>
                    </TableRow>
                  ) : null}
                </Fragment>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
