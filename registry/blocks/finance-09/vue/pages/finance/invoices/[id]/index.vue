<script setup lang="ts">
import { ref } from "vue";
import { Download, Printer } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const lines = [
  { description: "Brand workshop (half day)", qty: 1, rate: 1200 },
  { description: "UI kit deliverable", qty: 1, rate: 800 },
  { description: "Rush revision hours", qty: 4, rate: 95 },
];

const status = ref<"Due" | "Paid">("Due");
const subtotal = lines.reduce((sum, line) => sum + line.qty * line.rate, 0);
const tax = subtotal * 0.08;
const total = subtotal + tax;

const currency = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 48rem">
    <div
      class="border rounded-3 p-4 md:p-7 bg-body"
      style="box-shadow: 0 1px 0 color-mix(in oklch, var(--foreground) 6%, transparent)"
    >
      <header class="d-flex flex-wrap align-items-start justify-content-between gap-4 mb-5">
        <div>
          <p class="fw-semibold mb-1" style="letter-spacing: -0.03em">Acme Studio</p>
          <p class="fg-3 small mb-0">14 Moi Avenue · Nairobi</p>
        </div>
        <div class="text-end">
          <Badge :variant="status === 'Paid' ? 'secondary' : 'outline'" :class="status === 'Paid' ? 'theme-success' : ''">{{ status }}</Badge>
          <p class="h4 mb-0 mt-2" style="letter-spacing: -0.03em">INV-2048</p>
          <p class="fg-3 small mb-0">Issued Mar 1 · Due Mar 15</p>
        </div>
      </header>

      <div class="d-flex flex-wrap justify-content-between gap-4 mb-5">
        <div>
          <p class="fg-3 small mb-1">Bill to</p>
          <p class="fw-medium mb-0">Northwind Health</p>
          <p class="fg-3 small mb-0">Accounts Payable</p>
          <p class="fg-3 small mb-0">billing@northwind.test</p>
        </div>
        <div class="text-end">
          <p class="fg-3 small mb-1">Amount due</p>
          <p class="mb-0 fw-semibold" style="font-size: 1.75rem; letter-spacing: -0.04em; font-variant-numeric: tabular-nums">
            {{ currency(total) }}
          </p>
        </div>
      </div>

      <div class="border rounded-3 overflow-hidden mb-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead class="text-end">Qty</TableHead>
              <TableHead class="text-end">Rate</TableHead>
              <TableHead class="text-end">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="line in lines" :key="line.description">
              <TableCell>{{ line.description }}</TableCell>
              <TableCell class="text-end" style="font-variant-numeric: tabular-nums">{{ line.qty }}</TableCell>
              <TableCell class="text-end" style="font-variant-numeric: tabular-nums">{{ currency(line.rate) }}</TableCell>
              <TableCell class="text-end" style="font-variant-numeric: tabular-nums">{{ currency(line.qty * line.rate) }}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>

      <div class="ms-auto d-flex flex-column gap-2" style="max-width: 16rem">
        <div class="d-flex justify-content-between gap-3">
          <span class="fg-3">Subtotal</span>
          <span style="font-variant-numeric: tabular-nums">{{ currency(subtotal) }}</span>
        </div>
        <div class="d-flex justify-content-between gap-3">
          <span class="fg-3">Tax (8%)</span>
          <span style="font-variant-numeric: tabular-nums">{{ currency(tax) }}</span>
        </div>
        <Separator />
        <div class="d-flex justify-content-between gap-3 fw-semibold">
          <span>Total</span>
          <span style="font-variant-numeric: tabular-nums">{{ currency(total) }}</span>
        </div>
      </div>

      <Separator class="my-5" />

      <div class="d-flex flex-wrap gap-2">
        <Button type="button" :disabled="status === 'Paid'" @click="status = 'Paid'">
          {{ status === "Paid" ? "Paid in full" : "Pay invoice" }}
        </Button>
        <Button type="button" variant="outline">
          <Download :size="14" aria-hidden="true" />
          Download PDF
        </Button>
        <Button type="button" variant="ghost">
          <Printer :size="14" aria-hidden="true" />
          Print
        </Button>
      </div>
    </div>
  </main>
</template>
