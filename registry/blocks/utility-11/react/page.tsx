"use client";

import { Printer } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import styles from "./page.module.css";

const lines = [
  { item: "Design system license", qty: "1", amount: "$1,200.00" },
  { item: "Workspace seats (annual)", qty: "12", amount: "$3,588.00" },
  { item: "Priority support", qty: "1", amount: "$480.00" },
];

export default function Page() {
  return (
    <main className={`${styles.page} min-vh-100 px-4 md:px-7 py-7 mx-auto`} style={{ maxWidth: "48rem" }}>
      <div className={styles.toolbar}>
        <div>
          <p className="fg-3 small mb-0">Document</p>
          <h1 className="h4 mb-0" style={{ letterSpacing: "-0.03em" }}>
            Print view
          </h1>
        </div>
        <Button
          type="button"
          onClick={() => {
            window.print();
          }}
        >
          <Printer size={16} aria-hidden="true" />
          Print
        </Button>
      </div>

      <article className={styles.sheet}>
        <header className="d-flex flex-wrap align-items-start justify-content-between gap-3 mb-4">
          <div>
            <p className="fg-3 small mb-1">Northwind</p>
            <h2 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
              Invoice INV-2041
            </h2>
            <p className="fg-3 small mb-0">Issued 9 Dec 2026 · Due 23 Dec 2026</p>
          </div>
          <Badge variant="secondary">Paid</Badge>
        </header>

        <div className={`${styles.metaGrid} mb-4`}>
          <div>
            <p className="fg-3 small mb-1">Bill to</p>
            <p className="mb-0">Harbor Labs Ltd</p>
            <p className="fg-3 small mb-0">14 Moi Avenue, Nairobi</p>
          </div>
          <div>
            <p className="fg-3 small mb-1">Bill from</p>
            <p className="mb-0">Northwind Inc</p>
            <p className="fg-3 small mb-0">billing@northwind.example</p>
          </div>
          <div>
            <p className="fg-3 small mb-1">Payment</p>
            <p className="mb-0">Wire · KES</p>
          </div>
          <div>
            <p className="fg-3 small mb-1">Reference</p>
            <p className="mb-0">PO-8891</p>
          </div>
        </div>

        <Separator className="mb-4" />

        <table className="w-100 mb-4">
          <caption className="visually-hidden">Invoice line items</caption>
          <thead>
            <tr className="border-bottom">
              <th scope="col" className="py-2 text-start small fw-medium">
                Item
              </th>
              <th scope="col" className="py-2 text-end small fw-medium">
                Qty
              </th>
              <th scope="col" className="py-2 text-end small fw-medium">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {lines.map((line) => (
              <tr key={line.item} className="border-bottom">
                <td className="py-3">{line.item}</td>
                <td className="py-3 text-end">{line.qty}</td>
                <td className="py-3 text-end">{line.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="d-flex justify-content-end">
          <div style={{ minWidth: "12rem" }}>
            <div className="d-flex justify-content-between gap-4 small mb-1">
              <span className="fg-3">Subtotal</span>
              <span>$5,268.00</span>
            </div>
            <div className="d-flex justify-content-between gap-4 small mb-2">
              <span className="fg-3">Tax</span>
              <span>$0.00</span>
            </div>
            <div className="d-flex justify-content-between gap-4 fw-medium border-top pt-2">
              <span>Total</span>
              <span>$5,268.00</span>
            </div>
          </div>
        </div>

        <p className="fg-3 small mt-5 mb-0">
          Print styles hide the toolbar and flatten the sheet so the invoice fills the page.
        </p>
      </article>
    </main>
  );
}
