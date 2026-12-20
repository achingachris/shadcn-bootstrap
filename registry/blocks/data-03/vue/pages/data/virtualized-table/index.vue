<script setup lang="ts">
import { computed, ref } from "vue";

import { Badge, type BadgeVariant } from "@/components/ui/badge";

const TOTAL_ROWS = 1000;
const ROW_HEIGHT = 40;
const VIEWPORT_HEIGHT = 360;
const OVERSCAN = 4;

const statuses = ["200 OK", "201 Created", "204 No Content", "429 Throttled", "502 Bad Gateway"] as const;
const paths = ["/v2/events", "/v2/invoices", "/v2/users/sync", "/v2/webhooks/deliver", "/v2/tokens/verify"] as const;

const allRows = Array.from({ length: TOTAL_ROWS }, (_, i) => ({
  id: `EVT-${String(10000 - i)}`,
  path: paths[i % paths.length],
  status: statuses[i % 17 === 0 ? 4 : i % 11 === 0 ? 3 : i % 3],
  latency: `${24 + ((i * 37) % 210)} ms`,
  region: i % 2 === 0 ? "us-east-1" : "eu-west-1",
}));

const scrollTop = ref(0);

const startIndex = computed(() => Math.max(0, Math.floor(scrollTop.value / ROW_HEIGHT) - OVERSCAN));
const visibleCount = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) + OVERSCAN * 2;
const endIndex = computed(() => Math.min(TOTAL_ROWS, startIndex.value + visibleCount));
const slice = computed(() => allRows.slice(startIndex.value, endIndex.value));

const topPad = computed(() => startIndex.value * ROW_HEIGHT);
const bottomPad = computed(() => (TOTAL_ROWS - endIndex.value) * ROW_HEIGHT);

function onScroll(event: Event) {
  scrollTop.value = (event.currentTarget as HTMLElement).scrollTop;
}

function statusVariant(status: string): BadgeVariant {
  return status.startsWith("5") ? "destructive" : status.startsWith("4") ? "default" : "outline";
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 68rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
      <div>
        <p class="fg-3 small mb-1">High-volume stream</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Sticky header and virtualized table</h1>
      </div>
      <span class="fg-3 small font-monospace">
        Rendering rows {{ startIndex + 1 }} to {{ endIndex }} of {{ TOTAL_ROWS.toLocaleString() }}
      </span>
    </header>

    <div
      class="border overflow-auto"
      :style="{ height: `${VIEWPORT_HEIGHT + 44}px`, borderRadius: 'var(--radius)' }"
      tabindex="0"
      aria-label="Virtualized request log table"
      @scroll="onScroll"
    >
      <table class="table mb-0">
        <thead style="position: sticky; top: 0; z-index: 1; background: var(--background)">
          <tr>
            <th scope="col">Event ID</th>
            <th scope="col">Endpoint</th>
            <th scope="col">Region</th>
            <th scope="col">Status</th>
            <th scope="col" class="text-end">Latency</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="topPad > 0" aria-hidden="true">
            <td colspan="5" :style="{ height: `${topPad}px`, padding: 0, border: 0 }" />
          </tr>
          <tr v-for="row in slice" :key="row.id" :style="{ height: `${ROW_HEIGHT}px` }">
            <td class="font-monospace small fw-medium">{{ row.id }}</td>
            <td class="font-monospace small">{{ row.path }}</td>
            <td class="font-monospace small fg-3">{{ row.region }}</td>
            <td>
              <Badge :variant="statusVariant(row.status)">{{ row.status }}</Badge>
            </td>
            <td class="text-end font-monospace small">{{ row.latency }}</td>
          </tr>
          <tr v-if="bottomPad > 0" aria-hidden="true">
            <td colspan="5" :style="{ height: `${bottomPad}px`, padding: 0, border: 0 }" />
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>
