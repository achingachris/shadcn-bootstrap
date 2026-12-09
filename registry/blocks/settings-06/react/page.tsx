import { CreditCard, Download } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const invoices = [
  { id: "INV-2041", date: "Mar 1, 2026", amount: "$480.00", status: "Paid" },
  { id: "INV-2032", date: "Feb 1, 2026", amount: "$480.00", status: "Paid" },
  { id: "INV-2024", date: "Jan 1, 2026", amount: "$420.00", status: "Paid" },
  { id: "INV-2015", date: "Dec 1, 2025", amount: "$420.00", status: "Paid" },
  { id: "INV-2008", date: "Nov 1, 2025", amount: "$420.00", status: "Failed" },
];

export default function Page() {
  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "48rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Billing
        </h1>
        <p className="fg-3 mb-0">Payment method on file and recent invoices.</p>
      </header>

      <section className="border p-4 d-flex flex-wrap align-items-center justify-content-between gap-3" style={{ borderRadius: "var(--radius)" }}>
        <div className="d-flex align-items-center gap-3">
          <div
            className="d-flex align-items-center justify-content-center border"
            style={{ width: "2.75rem", height: "2.75rem", borderRadius: "var(--radius)" }}
          >
            <CreditCard size={18} aria-hidden="true" />
          </div>
          <div>
            <p className="fw-medium mb-0">Visa ending in 4242</p>
            <p className="fg-3 small mb-0">Expires 08/28 · Default for Team plan</p>
          </div>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm">
            Update card
          </Button>
          <Button type="button" variant="ghost" size="sm">
            Remove
          </Button>
        </div>
      </section>

      <section className="d-flex flex-column gap-3">
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-2">
          <div>
            <h2 className="h4 mb-1">Invoice history</h2>
            <p className="fg-3 small mb-0">Download PDFs for your records.</p>
          </div>
          <Button type="button" variant="outline" size="sm">
            <Download size={14} aria-hidden="true" />
            Export CSV
          </Button>
        </div>
        <div className="border" style={{ borderRadius: "var(--radius)" }}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-end"> </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-monospace small fw-medium">{invoice.id}</TableCell>
                  <TableCell className="small">{invoice.date}</TableCell>
                  <TableCell className="small font-monospace">{invoice.amount}</TableCell>
                  <TableCell>
                    <Badge variant={invoice.status === "Failed" ? "destructive" : "outline"}>{invoice.status}</Badge>
                  </TableCell>
                  <TableCell className="text-end">
                    <Button type="button" variant="ghost" size="sm">
                      PDF
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </main>
  );
}
