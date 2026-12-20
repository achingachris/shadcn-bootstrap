<script setup lang="ts">
import { computed, ref } from "vue";
import { ChevronDown, ChevronRight, Search } from "@lucide/vue";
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

const query = ref("");
const expanded = ref<string | null>("ORD-8841");

const filtered = computed(() => {
  const q = query.value.toLowerCase();
  return orders.filter(
    (order) => order.id.toLowerCase().includes(q) || order.customer.toLowerCase().includes(q) || order.status.toLowerCase().includes(q),
  );
});

const statusVariant = (status: string) => (status === "Paid" ? "secondary" : status === "Pending" ? "default" : "outline");

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 70rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Billing</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Recent transactions</h1>
      </div>
      <InputGroup style="max-width: 18rem">
        <InputGroupAddon>
          <Search :size="14" aria-hidden="true" />
        </InputGroupAddon>
        <Input
          v-model="query"
          type="search"
          placeholder="Filter by ID or customer..."
          aria-label="Filter transactions"
        />
      </InputGroup>
    </header>

    <div class="border" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead style="width: 2.5rem" />
            <TableHead>Order</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Plan</TableHead>
            <TableHead>Status</TableHead>
            <TableHead class="text-end">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <template v-for="order in filtered" :key="order.id">
            <TableRow>
              <TableCell>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  :aria-expanded="expanded === order.id"
                  :aria-label="`Toggle details for ${order.id}`"
                  @click="expanded = expanded === order.id ? null : order.id"
                >
                  <ChevronDown v-if="expanded === order.id" :size="14" aria-hidden="true" />
                  <ChevronRight v-else :size="14" aria-hidden="true" />
                </Button>
              </TableCell>
              <TableCell class="font-monospace small fw-medium">{{ order.id }}</TableCell>
              <TableCell>
                <span class="fw-medium d-block">{{ order.customer }}</span>
                <span class="fg-3 small">{{ order.email }}</span>
              </TableCell>
              <TableCell class="fg-3 small">{{ order.plan }}</TableCell>
              <TableCell>
                <Badge :variant="statusVariant(order.status)">{{ order.status }}</Badge>
              </TableCell>
              <TableCell class="text-end font-monospace fw-medium">{{ order.amount }}</TableCell>
            </TableRow>
            <TableRow v-if="expanded === order.id" class="bg-1">
              <TableCell colspan="6">
                <div class="d-flex flex-wrap justify-content-between gap-3 py-1 px-2 small">
                  <span><span class="fg-3">Date:</span> {{ order.date }}</span>
                  <span><span class="fg-3">Payment method:</span> {{ order.method }}</span>
                  <a href="#" class="fw-medium text-decoration-underline fg-body">Download receipt PDF</a>
                </div>
              </TableCell>
            </TableRow>
          </template>
        </TableBody>
      </Table>
    </div>
  </main>
</template>
