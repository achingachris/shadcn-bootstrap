<script setup lang="ts">
import { computed, ref } from "vue";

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

const page = ref(1);
const rows = computed(() => {
  const start = (page.value - 1) * pageSize;
  return invoices.slice(start, start + pageSize);
});
const sequence = computed(() => pages(page.value));

function go(event: MouseEvent, next: number) {
  event.preventDefault();
  page.value = next;
}
</script>

<template>
  <div class="d-flex min-vh-100 flex-column gap-4 p-7">
    <div>
      <h1 class="h3 mb-2">Invoices</h1>
      <p class="fg-3 mb-0">Page {{ page }} of {{ pageCount }}. The current page is in the middle of the list when it can be.</p>
    </div>
    <ul class="list-unstyled d-grid gap-2 mb-0">
      <li v-for="row in rows" :key="row.id" class="d-flex align-items-center gap-3 rounded-6 border px-4 py-3">
        <span class="fw-medium">{{ row.id }}</span>
        <span class="fg-3">{{ row.client }}</span>
        <Badge :variant="row.status === 'Open' ? 'secondary' : 'outline'" class="ms-auto">{{ row.status }}</Badge>
        <span class="fw-medium" style="width: 5rem; text-align: end">{{ row.total }}</span>
      </li>
    </ul>
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" :aria-disabled="page === 1" @click="go($event, Math.max(1, page - 1))" />
        </PaginationItem>
        <template v-for="(number, index) in sequence" :key="number">
          <PaginationItem v-if="index > 0 && number - sequence[index - 1] > 1">
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" :is-active="number === page" @click="go($event, number)">
              {{ number }}
            </PaginationLink>
          </PaginationItem>
        </template>
        <PaginationItem>
          <PaginationNext href="#" :aria-disabled="page === pageCount" @click="go($event, Math.min(pageCount, page + 1))" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  </div>
</template>
