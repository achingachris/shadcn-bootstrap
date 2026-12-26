"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

import styles from "./page.module.css";

interface NodeItem {
  id: string;
  label: string;
  kind: "Trigger" | "Action" | "Filter";
  x: number;
  y: number;
  enabled: boolean;
}

const seed: NodeItem[] = [
  { id: "n1", label: "Issue opened", kind: "Trigger", x: 8, y: 18, enabled: true },
  { id: "n2", label: "Label = blocks", kind: "Filter", x: 38, y: 18, enabled: true },
  { id: "n3", label: "Post to Slack", kind: "Action", x: 68, y: 18, enabled: true },
  { id: "n4", label: "Assign owner", kind: "Action", x: 38, y: 58, enabled: false },
];

export default function Page() {
  const [nodes, setNodes] = useState(seed);
  const [selectedId, setSelectedId] = useState("n2");
  const selected = nodes.find((node) => node.id === selectedId) ?? nodes[0];

  const updateSelected = (patch: Partial<NodeItem>) => {
    setNodes((prev) => prev.map((node) => (node.id === selected.id ? { ...node, ...patch } : node)));
  };

  const addNode = () => {
    const id = `n${Date.now()}`;
    setNodes((prev) => [
      ...prev,
      { id, label: "New action", kind: "Action", x: 68, y: 58, enabled: true },
    ]);
    setSelectedId(id);
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "78rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Automations</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Workflow editor
          </h1>
        </div>
        <Button type="button" size="sm" onClick={addNode}>
          <Plus size={14} aria-hidden="true" />
          Add node
        </Button>
      </header>

      <Row className="g-4">
        <Col lg={8}>
          <div className={`border ${styles.board}`}>
            <svg className={styles.edge} aria-hidden="true">
              <line x1="19%" y1="28%" x2="38%" y2="28%" stroke="var(--border)" strokeWidth="2" />
              <line x1="49%" y1="28%" x2="68%" y2="28%" stroke="var(--border)" strokeWidth="2" />
              <line x1="43.5%" y1="34%" x2="43.5%" y2="58%" stroke="var(--border)" strokeWidth="2" strokeDasharray="4 4" />
            </svg>
            {nodes.map((node) => (
              <button
                key={node.id}
                type="button"
                className={styles.node}
                aria-pressed={node.id === selected.id}
                data-selected={node.id === selected.id}
                style={{ left: `${node.x}%`, top: `${node.y}%`, opacity: node.enabled ? 1 : 0.55 }}
                onClick={() => setSelectedId(node.id)}
              >
                <Badge variant="outline" className="mb-2">
                  {node.kind}
                </Badge>
                <p className="small fw-medium mb-0">{node.label}</p>
              </button>
            ))}
          </div>
        </Col>

        <Col lg={4}>
          <aside className="border p-4 d-flex flex-column gap-4 h-100" style={{ borderRadius: "var(--radius)" }}>
            <div>
              <h2 className="h6 mb-1">Inspector</h2>
              <p className="fg-3 small mb-0">Edit the selected node.</p>
            </div>
            <Field>
              <FieldLabel htmlFor="node-label">Label</FieldLabel>
              <Input
                id="node-label"
                value={selected.label}
                onChange={(e) => updateSelected({ label: e.target.value })}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="node-kind">Kind</FieldLabel>
              <NativeSelect
                id="node-kind"
                value={selected.kind}
                onChange={(e) => updateSelected({ kind: e.target.value as NodeItem["kind"] })}
              >
                <NativeSelectOption>Trigger</NativeSelectOption>
                <NativeSelectOption>Filter</NativeSelectOption>
                <NativeSelectOption>Action</NativeSelectOption>
              </NativeSelect>
            </Field>
            <Separator />
            <label className="d-flex align-items-center justify-content-between gap-3" style={{ cursor: "pointer" }}>
              <span className="small">Enabled</span>
              <Switch checked={selected.enabled} onCheckedChange={(checked) => updateSelected({ enabled: checked })} />
            </label>
          </aside>
        </Col>
      </Row>
    </main>
  );
}
