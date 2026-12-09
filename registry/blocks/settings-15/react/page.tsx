"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Flag = {
  id: string;
  key: string;
  description: string;
  env: "Production" | "Staging" | "Development";
  enabled: boolean;
  rollout: number;
};

const seed: Flag[] = [
  {
    id: "1",
    key: "checkout.express",
    description: "One-click checkout on invoices",
    env: "Production",
    enabled: true,
    rollout: 25,
  },
  {
    id: "2",
    key: "editor.ai_suggest",
    description: "Inline AI rewrite suggestions",
    env: "Staging",
    enabled: true,
    rollout: 100,
  },
  {
    id: "3",
    key: "nav.command_palette",
    description: "Global command palette",
    env: "Production",
    enabled: true,
    rollout: 100,
  },
  {
    id: "4",
    key: "billing.usage_alerts",
    description: "Email when usage crosses 80%",
    env: "Development",
    enabled: false,
    rollout: 0,
  },
];

export default function Page() {
  const [flags, setFlags] = useState(seed);
  const [selectedId, setSelectedId] = useState(seed[0].id);
  const selected = flags.find((flag) => flag.id === selectedId) ?? flags[0];

  const updateSelected = (patch: Partial<Flag>) => {
    setFlags((prev) => prev.map((flag) => (flag.id === selected.id ? { ...flag, ...patch } : flag)));
  };

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "56rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Feature flags
        </h1>
        <p className="fg-3 mb-0">Toggle flags per environment and set a gradual rollout.</p>
      </header>

      <div className="border" style={{ borderRadius: "var(--radius)" }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Flag</TableHead>
              <TableHead>Environment</TableHead>
              <TableHead>Rollout</TableHead>
              <TableHead className="text-end">Enabled</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {flags.map((flag) => (
              <TableRow
                key={flag.id}
                className={flag.id === selectedId ? "table-active" : undefined}
                style={{ cursor: "pointer" }}
                onClick={() => setSelectedId(flag.id)}
              >
                <TableCell>
                  <p className="font-monospace small fw-medium mb-0">{flag.key}</p>
                  <p className="fg-3 small mb-0">{flag.description}</p>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{flag.env}</Badge>
                </TableCell>
                <TableCell className="font-monospace small">{flag.rollout}%</TableCell>
                <TableCell className="text-end" onClick={(event) => event.stopPropagation()}>
                  <Switch
                    checked={flag.enabled}
                    onCheckedChange={(next) =>
                      setFlags((prev) => prev.map((item) => (item.id === flag.id ? { ...item, enabled: next } : item)))
                    }
                    aria-label={`Enable ${flag.key}`}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <section className="border p-4 d-flex flex-column gap-4" style={{ borderRadius: "var(--radius)" }}>
        <div>
          <h2 className="h5 mb-1 font-monospace">{selected.key}</h2>
          <p className="fg-3 small mb-0">{selected.description}</p>
        </div>
        <Field>
          <div className="d-flex align-items-center justify-content-between gap-3 mb-2">
            <FieldLabel htmlFor="rollout">Rollout percentage</FieldLabel>
            <span className="font-monospace small">{selected.rollout}%</span>
          </div>
          <Slider
            id="rollout"
            min={0}
            max={100}
            step={5}
            value={selected.rollout}
            onValueChange={(value) => updateSelected({ rollout: value })}
            disabled={!selected.enabled}
            aria-label="Rollout percentage"
          />
          <FieldDescription>Traffic percentage that receives this flag when it is enabled.</FieldDescription>
        </Field>
        <div>
          <Button type="button" size="sm">
            Save flag
          </Button>
        </div>
      </section>
    </main>
  );
}
