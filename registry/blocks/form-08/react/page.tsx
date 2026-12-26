"use client";

import { useState } from "react";
import { GripVertical, Plus, Type, CheckSquare, List } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

type FieldType = "text" | "select" | "checkbox";

type BuilderField = {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
};

const palette: { type: FieldType; label: string; icon: typeof Type }[] = [
  { type: "text", label: "Short text", icon: Type },
  { type: "select", label: "Dropdown", icon: List },
  { type: "checkbox", label: "Checkbox", icon: CheckSquare },
];

let nextId = 3;

export default function Page() {
  const [fields, setFields] = useState<BuilderField[]>([
    { id: "1", type: "text", label: "Full name", required: true },
    { id: "2", type: "select", label: "Role", required: false },
  ]);
  const [selectedId, setSelectedId] = useState("1");
  const selected = fields.find((f) => f.id === selectedId) ?? fields[0];

  const addField = (type: FieldType) => {
    const id = String(++nextId);
    const field: BuilderField = {
      id,
      type,
      label: type === "text" ? "Untitled text" : type === "select" ? "Untitled select" : "Untitled checkbox",
      required: false,
    };
    setFields((prev) => [...prev, field]);
    setSelectedId(id);
  };

  const updateSelected = (patch: Partial<BuilderField>) => {
    setFields((prev) => prev.map((f) => (f.id === selected.id ? { ...f, ...patch } : f)));
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "64rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
            Form builder
          </h1>
          <p className="fg-3 mb-0">Drag fields from the palette, then tune settings.</p>
        </div>
        <Badge variant="outline">{fields.length} fields</Badge>
      </header>

      <Row gutter={4}>
        <Col span={12} lg={3}>
          <aside className="d-flex flex-column gap-2">
            <p className="small fg-3 text-uppercase mb-1" style={{ letterSpacing: "0.06em" }}>
              Palette
            </p>
            {palette.map((item) => (
              <Button
                key={item.type}
                type="button"
                variant="outline"
                className="justify-content-start"
                onClick={() => addField(item.type)}
              >
                <item.icon size={14} aria-hidden="true" />
                {item.label}
                <Plus size={14} className="ms-auto" aria-hidden="true" />
              </Button>
            ))}
          </aside>
        </Col>

        <Col span={12} lg={5}>
          <section className="border p-3 d-flex flex-column gap-2" style={{ borderRadius: "var(--radius)", minHeight: "20rem" }}>
            <p className="small fg-3 text-uppercase mb-1" style={{ letterSpacing: "0.06em" }}>
              Canvas
            </p>
            {fields.map((field) => (
              <button
                key={field.id}
                type="button"
                aria-pressed={selectedId === field.id}
                onClick={() => setSelectedId(field.id)}
                className={`d-flex align-items-center gap-2 text-start border-0 w-100 py-3 px-3 ${
                  selectedId === field.id ? "bg-1" : "bg-transparent"
                }`}
                style={{ borderRadius: "var(--radius)", cursor: "pointer" }}
              >
                <GripVertical size={14} className="fg-3" aria-hidden="true" />
                <span className="flex-grow-1">
                  <span className="d-block fw-medium">{field.label}</span>
                  <span className="small fg-3 text-capitalize">{field.type}</span>
                </span>
                {field.required ? <Badge>Required</Badge> : null}
              </button>
            ))}
          </section>
        </Col>

        <Col span={12} lg={4}>
          <section className="border p-3 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
            <p className="small fg-3 text-uppercase mb-0" style={{ letterSpacing: "0.06em" }}>
              Field settings
            </p>
            <Field>
              <FieldLabel htmlFor="field-label">Label</FieldLabel>
              <Input
                id="field-label"
                value={selected.label}
                onChange={(e) => updateSelected({ label: e.target.value })}
              />
            </Field>
            <Field>
              <FieldLabel>Type</FieldLabel>
              <Select
                value={selected.type}
                onValueChange={(type) => updateSelected({ type: type as FieldType })}
              >
                <SelectTrigger aria-label="Field type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="text">Short text</SelectItem>
                  <SelectItem value="select">Dropdown</SelectItem>
                  <SelectItem value="checkbox">Checkbox</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field orientation="horizontal" className="align-items-center justify-content-between">
              <FieldLabel htmlFor="field-required" className="mb-0">
                Required
              </FieldLabel>
              <Switch
                id="field-required"
                checked={selected.required}
                onCheckedChange={(required) => updateSelected({ required })}
              />
            </Field>
          </section>
        </Col>
      </Row>
    </main>
  );
}
