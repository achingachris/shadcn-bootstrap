<script setup lang="ts">
import { Printer } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const lines = [
  { id: "1", name: "Linen overshirt", qty: 1, price: "$128.00" },
  { id: "2", name: "Canvas tote", qty: 1, price: "$42.00" },
];

function print() {
  window.print();
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 40rem">
    <div :class="['d-flex justify-content-end', $style.noPrint]">
      <Button type="button" variant="outline" size="sm" @click="print">
        <Printer :size="14" aria-hidden="true" />
        Print
      </Button>
    </div>

    <article :class="['border p-4 md:p-5 d-flex flex-column gap-4', $style.receipt]">
      <header class="d-flex flex-wrap justify-content-between gap-3">
        <div>
          <p class="fw-semibold mb-1">Acme</p>
          <p class="fg-3 small mb-0">
            14 Moi Avenue
            <br />
            Nairobi
          </p>
        </div>
        <div class="md:text-end">
          <p class="mb-0 fw-medium">Receipt</p>
          <p class="fg-3 small mb-0">Order ACM-48291</p>
          <p class="fg-3 small mb-0">Mar 9, 2026</p>
        </div>
      </header>

      <Separator />

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Item</TableHead>
            <TableHead class="text-end">Qty</TableHead>
            <TableHead class="text-end">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="line in lines" :key="line.id">
            <TableCell>{{ line.name }}</TableCell>
            <TableCell class="text-end" style="font-variant-numeric: tabular-nums">{{ line.qty }}</TableCell>
            <TableCell class="text-end" style="font-variant-numeric: tabular-nums">{{ line.price }}</TableCell>
          </TableRow>
        </TableBody>
      </Table>

      <div class="d-flex flex-column gap-2 ms-auto" style="min-inline-size: 12rem; font-variant-numeric: tabular-nums">
        <div class="d-flex justify-content-between">
          <span class="fg-3">Subtotal</span>
          <span>$170.00</span>
        </div>
        <div class="d-flex justify-content-between">
          <span class="fg-3">Shipping</span>
          <span>$12.00</span>
        </div>
        <div class="d-flex justify-content-between">
          <span class="fg-3">Tax</span>
          <span>$12.00</span>
        </div>
        <Separator />
        <div class="d-flex justify-content-between fw-medium">
          <span>Total</span>
          <span>$194.00</span>
        </div>
        <p class="fg-3 small mb-0">Paid with Visa ending 4242</p>
      </div>
    </article>
  </main>
</template>

<style module>
@layer custom {
  @media print {
    .noPrint {
      display: none !important;
    }

    .receipt {
      border: 0 !important;
      padding: 0 !important;
      max-inline-size: none !important;
    }
  }
}
</style>
