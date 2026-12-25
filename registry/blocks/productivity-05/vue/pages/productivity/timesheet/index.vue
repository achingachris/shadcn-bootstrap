<script setup lang="ts">
import { computed, ref } from "vue";
import { Send } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

interface Row {
  id: string;
  project: string;
  hours: number[];
}

const seed: Row[] = [
  { id: "r1", project: "Blocks catalog", hours: [6, 5, 7, 4, 3, 0, 0] },
  { id: "r2", project: "Theme generator", hours: [1, 2, 0, 3, 2, 0, 0] },
  { id: "r3", project: "Docs coverage", hours: [1, 1, 1, 1, 2, 0, 0] },
];

const rows = ref<Row[]>(seed);
const submitted = ref(false);

const dayTotals = computed(() =>
  days.map((_, dayIndex) => rows.value.reduce((sum, row) => sum + (row.hours[dayIndex] || 0), 0)),
);
const weekTotal = computed(() => dayTotals.value.reduce((a, b) => a + b, 0));

function rowTotal(row: Row) {
  return row.hours.reduce((a, b) => a + b, 0);
}

function setHour(rowId: string, dayIndex: number, event: Event) {
  const input = event.target as HTMLInputElement;
  const next = Number(input.value);
  const hours = Number.isFinite(next) ? Math.max(0, Math.min(24, next)) : 0;
  // Keep the field on the clamped value, as React's controlled input does, even when the state doesn't change.
  if (hours !== next) input.value = String(hours);
  rows.value = rows.value.map((row) =>
    row.id === rowId ? { ...row, hours: row.hours.map((h, i) => (i === dayIndex ? hours : h)) } : row,
  );
  submitted.value = false;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 78rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Week of Mar 9</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Timesheet</h1>
      </div>
      <div class="d-flex align-items-center gap-2">
        <Badge variant="outline">{{ weekTotal }}h total</Badge>
        <Button type="button" size="sm" :disabled="submitted || weekTotal === 0" @click="submitted = true">
          <Send :size="14" aria-hidden="true" />
          {{ submitted ? "Submitted" : "Submit week" }}
        </Button>
      </div>
    </header>

    <div class="border overflow-x-auto" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Project</TableHead>
            <TableHead v-for="day in days" :key="day" class="text-center" style="min-width: 4.5rem">
              {{ day }}
            </TableHead>
            <TableHead class="text-end">Row</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="row in rows" :key="row.id">
            <TableCell class="fw-medium">{{ row.project }}</TableCell>
            <TableCell v-for="(hour, dayIndex) in row.hours" :key="days[dayIndex]">
              <Input
                type="number"
                min="0"
                max="24"
                step="0.5"
                :model-value="hour"
                :aria-label="`${row.project} ${days[dayIndex]} hours`"
                class="text-center"
                style="width: 4.25rem; margin-inline: auto"
                @input="setHour(row.id, dayIndex, $event)"
              />
            </TableCell>
            <TableCell class="text-end font-monospace small">{{ rowTotal(row) }}</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell class="fw-medium">Daily total</TableCell>
            <TableCell v-for="(total, i) in dayTotals" :key="days[i]" class="text-center font-monospace small">
              {{ total }}
            </TableCell>
            <TableCell class="text-end font-monospace small fw-medium">{{ weekTotal }}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>

    <p v-if="submitted" class="small mb-0 fw-medium" role="status">Timesheet submitted for approval.</p>
  </main>
</template>
