"use client";

import { Printer } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import styles from "./page.module.css";

const lines = [
  { id: "1", name: "Linen overshirt", qty: 1, price: "$128.00" },
  { id: "2", name: "Canvas tote", qty: 1, price: "$42.00" },
];

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "40rem" }}>
      <div className={`d-flex justify-content-end ${styles.noPrint}`}>
        <Button type="button" variant="outline" size="sm" onClick={() => window.print()}>
          <Printer size={14} aria-hidden="true" />
          Print
        </Button>
      </div>

      <article className={`border p-4 md:p-5 d-flex flex-column gap-4 ${styles.receipt}`}>
        <header className="d-flex flex-wrap justify-content-between gap-3">
          <div>
            <p className="fw-semibold mb-1">Acme</p>
            <p className="fg-3 small mb-0">
              14 Moi Avenue
              <br />
              Nairobi
            </p>
          </div>
          <div className="md:text-end">
            <h1 className="fs-md fw-medium lh-md mb-0">Receipt</h1>
            <p className="fg-3 small mb-0">Order ACM-48291</p>
            <p className="fg-3 small mb-0">Mar 9, 2026</p>
          </div>
        </header>

        <Separator />

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead className="text-end">Qty</TableHead>
              <TableHead className="text-end">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {lines.map((line) => (
              <TableRow key={line.id}>
                <TableCell>{line.name}</TableCell>
                <TableCell className="text-end" style={{ fontVariantNumeric: "tabular-nums" }}>
                  {line.qty}
                </TableCell>
                <TableCell className="text-end" style={{ fontVariantNumeric: "tabular-nums" }}>
                  {line.price}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="d-flex flex-column gap-2 ms-auto" style={{ minInlineSize: "12rem", fontVariantNumeric: "tabular-nums" }}>
          <div className="d-flex justify-content-between">
            <span className="fg-3">Subtotal</span>
            <span>$170.00</span>
          </div>
          <div className="d-flex justify-content-between">
            <span className="fg-3">Shipping</span>
            <span>$12.00</span>
          </div>
          <div className="d-flex justify-content-between">
            <span className="fg-3">Tax</span>
            <span>$12.00</span>
          </div>
          <Separator />
          <div className="d-flex justify-content-between fw-medium">
            <span>Total</span>
            <span>$194.00</span>
          </div>
          <p className="fg-3 small mb-0">Paid with Visa ending 4242</p>
        </div>
      </article>
    </main>
  );
}
