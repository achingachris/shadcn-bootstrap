<script setup lang="ts">
import { computed, ref } from "vue";

import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const records = [
  { region: "North America", plan: "Enterprise", q1: 120, q2: 145, q3: 160 },
  { region: "North America", plan: "Team", q1: 64, q2: 72, q3: 80 },
  { region: "Europe", plan: "Enterprise", q1: 92, q2: 108, q3: 118 },
  { region: "Europe", plan: "Team", q1: 51, q2: 59, q3: 66 },
  { region: "Asia-Pacific", plan: "Enterprise", q1: 48, q2: 61, q3: 74 },
  { region: "Asia-Pacific", plan: "Team", q1: 33, q2: 40, q3: 49 },
];

const groupBy = ref<"region" | "plan">("region");

const grouped = computed(() => {
  const keys = Array.from(new Set(records.map((r) => r[groupBy.value])));
  return keys.map((key) => {
    const items = records.filter((r) => r[groupBy.value] === key);
    const q1 = items.reduce((s, r) => s + r.q1, 0);
    const q2 = items.reduce((s, r) => s + r.q2, 0);
    const q3 = items.reduce((s, r) => s + r.q3, 0);
    return { key, q1, q2, q3, total: q1 + q2 + q3 };
  });
});

const totals = computed(() =>
  grouped.value.reduce(
    (acc, g) => ({ q1: acc.q1 + g.q1, q2: acc.q2 + g.q2, q3: acc.q3 + g.q3, total: acc.total + g.total }),
    { q1: 0, q2: 0, q3: 0, total: 0 },
  ),
);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 62rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">ARR bookings ($k)</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Pivot table</h1>
      </div>
      <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)" role="group" aria-label="Group rows by">
        <Button type="button" size="sm" :variant="groupBy === 'region' ? 'default' : 'ghost'" @click="groupBy = 'region'">
          Group by region
        </Button>
        <Button type="button" size="sm" :variant="groupBy === 'plan' ? 'default' : 'ghost'" @click="groupBy = 'plan'">
          Group by plan
        </Button>
      </div>
    </header>

    <div class="border" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{{ groupBy === "region" ? "Region" : "Plan tier" }}</TableHead>
            <TableHead class="text-end">Q1</TableHead>
            <TableHead class="text-end">Q2</TableHead>
            <TableHead class="text-end">Q3</TableHead>
            <TableHead class="text-end">Row total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="row in grouped" :key="row.key">
            <TableCell class="fw-medium">{{ row.key }}</TableCell>
            <TableCell class="text-end font-monospace">${{ row.q1 }}k</TableCell>
            <TableCell class="text-end font-monospace">${{ row.q2 }}k</TableCell>
            <TableCell class="text-end font-monospace">${{ row.q3 }}k</TableCell>
            <TableCell class="text-end font-monospace fw-semibold">${{ row.total }}k</TableCell>
          </TableRow>
          <TableRow class="bg-1 fw-semibold">
            <TableCell>Grand total</TableCell>
            <TableCell class="text-end font-monospace">${{ totals.q1 }}k</TableCell>
            <TableCell class="text-end font-monospace">${{ totals.q2 }}k</TableCell>
            <TableCell class="text-end font-monospace">${{ totals.q3 }}k</TableCell>
            <TableCell class="text-end font-monospace">${{ totals.total }}k</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  </main>
</template>
