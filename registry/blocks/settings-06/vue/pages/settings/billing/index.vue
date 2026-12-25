<script setup lang="ts">
import { CreditCard, Download } from "@lucide/vue";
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
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 48rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Billing</h1>
      <p class="fg-3 mb-0">Payment method on file and recent invoices.</p>
    </header>

    <section
      class="border p-4 d-flex flex-wrap align-items-center justify-content-between gap-3"
      style="border-radius: var(--radius)"
    >
      <div class="d-flex align-items-center gap-3">
        <div
          class="d-flex align-items-center justify-content-center border"
          style="width: 2.75rem; height: 2.75rem; border-radius: var(--radius)"
        >
          <CreditCard :size="18" aria-hidden="true" />
        </div>
        <div>
          <p class="fw-medium mb-0">Visa ending in 4242</p>
          <p class="fg-3 small mb-0">Expires 08/28 · Default for Team plan</p>
        </div>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm">Update card</Button>
        <Button type="button" variant="ghost" size="sm">Remove</Button>
      </div>
    </section>

    <section class="d-flex flex-column gap-3">
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <h2 class="h4 mb-1">Invoice history</h2>
          <p class="fg-3 small mb-0">Download PDFs for your records.</p>
        </div>
        <Button type="button" variant="outline" size="sm">
          <Download :size="14" aria-hidden="true" />
          Export CSV
        </Button>
      </div>
      <div class="border" style="border-radius: var(--radius)">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead class="text-end"> </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="invoice in invoices" :key="invoice.id">
              <TableCell class="font-monospace small fw-medium">{{ invoice.id }}</TableCell>
              <TableCell class="small">{{ invoice.date }}</TableCell>
              <TableCell class="small font-monospace">{{ invoice.amount }}</TableCell>
              <TableCell>
                <Badge :variant="invoice.status === 'Failed' ? 'destructive' : 'outline'">{{ invoice.status }}</Badge>
              </TableCell>
              <TableCell class="text-end">
                <Button type="button" variant="ghost" size="sm">PDF</Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </section>
  </main>
</template>
