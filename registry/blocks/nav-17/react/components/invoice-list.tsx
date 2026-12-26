"use client";

import * as React from "react";

import { Badge } from "@/components/ui/badge";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const clients = ["Northwind", "Globex", "Initech", "Umbrella", "Hooli"];
const invoices = Array.from({ length: 24 }, (_, index) => ({
  id: `INV-${1040 + index}`,
  client: clients[index % clients.length],
  status: index % 5 === 0 ? "Open" : "Paid",
  total: `$${(840 + index * 75).toLocaleString("en-US")}`,
}));

const pageSize = 4;
const pageCount = Math.ceil(invoices.length / pageSize);

function pages(current: number) {
  const shown = new Set([1, pageCount, current - 1, current, current + 1]);
  return [...shown].filter((page) => page >= 1 && page <= pageCount).sort((a, b) => a - b);
}

export function InvoiceList() {
  const [page, setPage] = React.useState(1);
  const start = (page - 1) * pageSize;
  const rows = invoices.slice(start, start + pageSize);
  const sequence = pages(page);

  function go(event: React.MouseEvent<HTMLAnchorElement>, next: number) {
    event.preventDefault();
    setPage(next);
  }

  return (
    <main className="d-flex min-vh-100 flex-column gap-4 p-7">
      <div>
        <h1 className="h3 mb-2">Invoices</h1>
        <p className="fg-3 mb-0">Page {page} of {pageCount}. The current page is in the middle of the list when it can be.</p>
      </div>
      <ul className="list-unstyled d-grid gap-2 mb-0">
        {rows.map((row) => (
          <li key={row.id} className="d-flex align-items-center gap-3 rounded-6 border px-4 py-3">
            <span className="fw-medium">{row.id}</span>
            <span className="fg-3">{row.client}</span>
            <Badge variant={row.status === "Open" ? "secondary" : "outline"} className="ms-auto">{row.status}</Badge>
            <span className="fw-medium" style={{ width: "5rem", textAlign: "end" }}>{row.total}</span>
          </li>
        ))}
      </ul>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" aria-disabled={page === 1} onClick={(event) => go(event, Math.max(1, page - 1))} />
          </PaginationItem>
          {sequence.map((number, index) => {
            const gap = index > 0 && number - sequence[index - 1] > 1;
            return (
              <React.Fragment key={number}>
                {gap && (
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                )}
                <PaginationItem>
                  <PaginationLink href="#" isActive={number === page} onClick={(event) => go(event, number)}>
                    {number}
                  </PaginationLink>
                </PaginationItem>
              </React.Fragment>
            );
          })}
          <PaginationItem>
            <PaginationNext href="#" aria-disabled={page === pageCount} onClick={(event) => go(event, Math.min(pageCount, page + 1))} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </main>
  );
}
