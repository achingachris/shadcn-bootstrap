"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

import styles from "./page.module.css";

interface Line {
  id: string;
  description: string;
  qty: number;
  rate: number;
}

const seed: Line[] = [
  { id: "1", description: "Brand workshop (half day)", qty: 1, rate: 1200 },
  { id: "2", description: "UI kit deliverable", qty: 1, rate: 800 },
  { id: "3", description: "Rush revision hours", qty: 4, rate: 95 },
];

export default function Page() {
  const [client, setClient] = useState("Northwind Health");
  const [lines, setLines] = useState(seed);
  const [taxRate, setTaxRate] = useState(8);

  const subtotal = useMemo(
    () => lines.reduce((sum, line) => sum + line.qty * line.rate, 0),
    [lines],
  );
  const tax = subtotal * (taxRate / 100);
  const total = subtotal + tax;

  const updateLine = (id: string, patch: Partial<Line>) => {
    setLines((prev) => prev.map((line) => (line.id === id ? { ...line, ...patch } : line)));
  };

  const addLine = () => {
    setLines((prev) => [
      ...prev,
      { id: String(Date.now()), description: "", qty: 1, rate: 0 },
    ]);
  };

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "64rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
        <div>
          <p className="fg-3 small mb-1">Invoices</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            New invoice
          </h1>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Button type="button" variant="outline">
            Save draft
          </Button>
          <Button type="button">Send invoice</Button>
        </div>
      </header>

      <Row gutter={5}>
        <Col span={12} lg={8}>
          <Field className="mb-4">
            <FieldLabel htmlFor="invoice-client">Bill to</FieldLabel>
            <Input id="invoice-client" value={client} onChange={(e) => setClient(e.target.value)} />
          </Field>

          <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
            <h2 className="h5 mb-0">Line items</h2>
            <Button type="button" size="sm" variant="outline" onClick={addLine}>
              <Plus size={14} aria-hidden="true" />
              Add line
            </Button>
          </div>

          <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
            {lines.map((line) => (
              <li key={line.id} className="border rounded-3 p-3">
                <div className={styles.lineGrid}>
                  <Field className="mb-0">
                    <FieldLabel htmlFor={`desc-${line.id}`}>Description</FieldLabel>
                    <Input
                      id={`desc-${line.id}`}
                      value={line.description}
                      onChange={(e) => updateLine(line.id, { description: e.target.value })}
                    />
                  </Field>
                  <Field className="mb-0">
                    <FieldLabel htmlFor={`qty-${line.id}`}>Qty</FieldLabel>
                    <Input
                      id={`qty-${line.id}`}
                      type="number"
                      min={0}
                      value={line.qty}
                      onChange={(e) => updateLine(line.id, { qty: Number(e.target.value) || 0 })}
                    />
                  </Field>
                  <Field className="mb-0">
                    <FieldLabel htmlFor={`rate-${line.id}`}>Rate</FieldLabel>
                    <Input
                      id={`rate-${line.id}`}
                      type="number"
                      min={0}
                      step="0.01"
                      value={line.rate}
                      onChange={(e) => updateLine(line.id, { rate: Number(e.target.value) || 0 })}
                    />
                  </Field>
                  <div className="d-flex flex-column align-items-end justify-content-end">
                    <span className="fg-3 small mb-1">Line</span>
                    <div className="d-flex align-items-center gap-2">
                      <span className="fw-medium" style={{ fontVariantNumeric: "tabular-nums" }}>
                        {(line.qty * line.rate).toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                        })}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Remove line"
                        disabled={lines.length === 1}
                        onClick={() => setLines((prev) => prev.filter((l) => l.id !== line.id))}
                      >
                        <Trash2 size={14} aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Col>

        <Col span={12} lg={4}>
          <aside
            className="border rounded-3 p-4 d-flex flex-column gap-3 position-sticky"
            style={{ top: "1rem" }}
            aria-labelledby="invoice-totals"
          >
            <h2 id="invoice-totals" className="h5 mb-0">
              Totals
            </h2>
            <Field>
              <FieldLabel htmlFor="tax-rate">Tax rate (%)</FieldLabel>
              <Input
                id="tax-rate"
                type="number"
                min={0}
                step="0.1"
                value={taxRate}
                onChange={(e) => setTaxRate(Number(e.target.value) || 0)}
              />
            </Field>
            <Separator />
            <div className="d-flex justify-content-between gap-3">
              <span className="fg-3">Subtotal</span>
              <span style={{ fontVariantNumeric: "tabular-nums" }}>
                {subtotal.toLocaleString("en-US", { style: "currency", currency: "USD" })}
              </span>
            </div>
            <div className="d-flex justify-content-between gap-3">
              <span className="fg-3">Tax</span>
              <span style={{ fontVariantNumeric: "tabular-nums" }}>
                {tax.toLocaleString("en-US", { style: "currency", currency: "USD" })}
              </span>
            </div>
            <Separator />
            <div className="d-flex justify-content-between gap-3 align-items-baseline">
              <span className="fw-semibold">Due</span>
              <span
                className="fw-semibold"
                style={{ fontSize: "1.5rem", letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}
              >
                {total.toLocaleString("en-US", { style: "currency", currency: "USD" })}
              </span>
            </div>
          </aside>
        </Col>
      </Row>
    </main>
  );
}
