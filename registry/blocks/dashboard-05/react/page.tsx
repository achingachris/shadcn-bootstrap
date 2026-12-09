"use client";

import { Fragment, useState } from "react";
import { ChevronDown, ChevronRight, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const orders = [
  { id: "ORD-8841", customer: "Northwind Health", email: "billing@northwind.io", plan: "Enterprise Annual", amount: "$4,800.00", status: "Paid", date: "May 2, 2026", method: "ACH ending 4102" },
  { id: "ORD-8840", customer: "Kestrel Labs", email: "ap@kestrel.dev", plan: "Team Monthly", amount: "$420.00", status: "Paid", date: "May 2, 2026", method: "Visa ending 8821" },
  { id: "ORD-8839", customer: "Solstice Freight", email: "finance@solstice.co", plan: "Team Annual", amount: "$2,880.00", status: "Pending", date: "May 1, 2026", method: "Wire transfer" },
  { id: "ORD-8838", customer: "Veridian Media", email: "ops@veridian.tv", plan: "Pro Monthly", amount: "$96.00", status: "Refunded", date: "Apr 30, 2026", method: "Mastercard ending 0194" },
  { id: "ORD-8837", customer: "Alder & Pine", email: "accounts@alderpine.com", plan: "Enterprise Monthly", amount: "$1,250.00", status: "Paid", date: "Apr 29, 2026", method: "ACH ending 9903" },
];

export default function Page() {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>("ORD-8841");

  const filtered = orders.filter(
    (order) =>
      order.id.toLowerCase().includes(query.toLowerCase()) ||
      order.customer.toLowerCase().includes(query.toLowerCase()) ||
      order.status.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "70rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Billing</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Recent transactions
          </h1>
        </div>
        <InputGroup style={{ maxWidth: "18rem" }}>
          <InputGroupAddon>
            <Search size={14} aria-hidden="true" />
          </InputGroupAddon>
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter by ID or customer..."
            aria-label="Filter transactions"
          />
        </InputGroup>
      </header>

      <div className="border" style={{ borderRadius: "var(--radius)" }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "2.5rem" }} />
              <TableHead>Order</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-end">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((order) => {
              const open = expanded === order.id;
              return (
                <Fragment key={order.id}>
                  <TableRow>
                    <TableCell>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-expanded={open}
                        aria-label={`Toggle details for ${order.id}`}
                        onClick={() => setExpanded(open ? null : order.id)}
                      >
                        {open ? <ChevronDown size={14} aria-hidden="true" /> : <ChevronRight size={14} aria-hidden="true" />}
                      </Button>
                    </TableCell>
                    <TableCell className="font-monospace small fw-medium">{order.id}</TableCell>
                    <TableCell>
                      <span className="fw-medium d-block">{order.customer}</span>
                      <span className="fg-3 small">{order.email}</span>
                    </TableCell>
                    <TableCell className="fg-3 small">{order.plan}</TableCell>
                    <TableCell>
                      <Badge variant={order.status === "Paid" ? "secondary" : order.status === "Pending" ? "default" : "outline"}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-end font-monospace fw-medium">{order.amount}</TableCell>
                  </TableRow>
                  {open ? (
                    <TableRow className="bg-1">
                      <TableCell colSpan={6}>
                        <div className="d-flex flex-wrap justify-content-between gap-3 py-1 px-2 small">
                          <span>
                            <span className="fg-3">Date:</span> {order.date}
                          </span>
                          <span>
                            <span className="fg-3">Payment method:</span> {order.method}
                          </span>
                          <a href="#" className="fw-medium text-decoration-underline fg-body">
                            Download receipt PDF
                          </a>
                        </div>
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
