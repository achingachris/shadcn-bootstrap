"use client";

import { useState } from "react";
import { Download, Printer } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const lines = [
  { description: "Brand workshop (half day)", qty: 1, rate: 1200 },
  { description: "UI kit deliverable", qty: 1, rate: 800 },
  { description: "Rush revision hours", qty: 4, rate: 95 },
];

export default function Page() {
  const [status, setStatus] = useState<"Due" | "Paid">("Due");
  const subtotal = lines.reduce((sum, line) => sum + line.qty * line.rate, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "48rem" }}>
      <div
        className="border rounded-3 p-4 md:p-7 bg-body"
        style={{ boxShadow: "0 1px 0 color-mix(in oklch, var(--foreground) 6%, transparent)" }}
      >
        <header className="d-flex flex-wrap align-items-start justify-content-between gap-4 mb-5">
          <div>
            <p className="fw-semibold mb-1" style={{ letterSpacing: "-0.03em" }}>
              Acme Studio
            </p>
            <p className="fg-3 small mb-0">14 Moi Avenue · Nairobi</p>
          </div>
          <div className="text-end">
            <Badge variant={status === "Paid" ? "secondary" : "outline"} className={status === "Paid" ? "theme-success" : ""}>
              {status}
            </Badge>
            <h1 className="h4 mb-0 mt-2" style={{ letterSpacing: "-0.03em" }}>
              INV-2048
            </h1>
            <p className="fg-3 small mb-0">Issued Mar 1 · Due Mar 15</p>
          </div>
        </header>

        <div className="d-flex flex-wrap justify-content-between gap-4 mb-5">
          <div>
            <p className="fg-3 small mb-1">Bill to</p>
            <p className="fw-medium mb-0">Northwind Health</p>
            <p className="fg-3 small mb-0">Accounts Payable</p>
            <p className="fg-3 small mb-0">billing@northwind.test</p>
          </div>
          <div className="text-end">
            <p className="fg-3 small mb-1">Amount due</p>
            <p
              className="mb-0 fw-semibold"
              style={{ fontSize: "1.75rem", letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}
            >
              {total.toLocaleString("en-US", { style: "currency", currency: "USD" })}
            </p>
          </div>
        </div>

        <div className="border rounded-3 overflow-hidden mb-4">
          <Table aria-label="Line items">
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead className="text-end">Qty</TableHead>
                <TableHead className="text-end">Rate</TableHead>
                <TableHead className="text-end">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lines.map((line) => (
                <TableRow key={line.description}>
                  <TableCell>{line.description}</TableCell>
                  <TableCell className="text-end" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {line.qty}
                  </TableCell>
                  <TableCell className="text-end" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {line.rate.toLocaleString("en-US", { style: "currency", currency: "USD" })}
                  </TableCell>
                  <TableCell className="text-end" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {(line.qty * line.rate).toLocaleString("en-US", { style: "currency", currency: "USD" })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="ms-auto d-flex flex-column gap-2" style={{ maxWidth: "16rem" }}>
          <div className="d-flex justify-content-between gap-3">
            <span className="fg-3">Subtotal</span>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>
              {subtotal.toLocaleString("en-US", { style: "currency", currency: "USD" })}
            </span>
          </div>
          <div className="d-flex justify-content-between gap-3">
            <span className="fg-3">Tax (8%)</span>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>
              {tax.toLocaleString("en-US", { style: "currency", currency: "USD" })}
            </span>
          </div>
          <Separator />
          <div className="d-flex justify-content-between gap-3 fw-semibold">
            <span>Total</span>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>
              {total.toLocaleString("en-US", { style: "currency", currency: "USD" })}
            </span>
          </div>
        </div>

        <Separator className="my-5" />

        <div className="d-flex flex-wrap gap-2">
          <Button
            type="button"
            disabled={status === "Paid"}
            onClick={() => setStatus("Paid")}
          >
            {status === "Paid" ? "Paid in full" : "Pay invoice"}
          </Button>
          <Button type="button" variant="outline">
            <Download size={14} aria-hidden="true" />
            Download PDF
          </Button>
          <Button type="button" variant="ghost">
            <Printer size={14} aria-hidden="true" />
            Print
          </Button>
        </div>
      </div>
    </main>
  );
}
