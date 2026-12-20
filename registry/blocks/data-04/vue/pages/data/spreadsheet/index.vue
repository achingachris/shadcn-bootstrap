<script setup lang="ts">
import { ref } from "vue";

import { Input } from "@/components/ui/input";

const cols = ["A", "B", "C", "D"] as const;
const rowHeaders = ["Item", "Q1 ($)", "Q2 ($)", "Q3 ($)"];

const initialGrid = [
  ["Compute", "14200", "15800", "16400"],
  ["Storage", "4800", "5100", "5600"],
  ["Bandwidth", "3100", "3450", "3900"],
  ["Observability", "2400", "2400", "2750"],
];

const grid = ref(initialGrid);
const active = ref<{ r: number; c: number }>({ r: 0, c: 1 });

function updateCell(r: number, c: number, value: string | number | undefined) {
  grid.value = grid.value.map((row, ri) => (ri === r ? row.map((cell, ci) => (ci === c ? String(value ?? "") : cell)) : row));
}

const colSum = (c: number) => grid.value.reduce((sum, row) => sum + (Number(row[c]) || 0), 0);
const rowSum = (r: number) => [1, 2, 3].reduce((sum, c) => sum + (Number(grid.value[r][c]) || 0), 0);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 66rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
      <div>
        <p class="fg-3 small mb-1">Infrastructure forecast</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Spreadsheet grid</h1>
      </div>
      <div class="d-flex align-items-center gap-2 border px-3 py-1 small font-monospace" style="border-radius: var(--radius)">
        <span class="fg-3">{{ cols[active.c] }}{{ active.r + 1 }}</span>
        <span class="border-start ps-2">{{ grid[active.r][active.c] }}</span>
      </div>
    </header>

    <div class="border overflow-x-auto" style="border-radius: var(--radius)">
      <table class="table table-bordered mb-0">
        <thead>
          <tr class="bg-1 small fg-3">
            <th scope="col" style="width: 2.5rem" class="text-center font-monospace">#</th>
            <th v-for="(label, i) in rowHeaders" :key="label" scope="col">
              <span class="font-monospace me-2">{{ cols[i] }}</span>{{ label }}
            </th>
            <th scope="col" class="text-end font-monospace">E · Total</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, r) in grid" :key="r">
            <th scope="row" class="text-center font-monospace small fg-3 bg-1 align-middle">{{ r + 1 }}</th>
            <td v-for="(cell, c) in row" :key="c" class="p-1">
              <Input
                :model-value="cell"
                :aria-label="`Cell ${cols[c]}${r + 1}`"
                :class="`border-0 shadow-none ${c > 0 ? 'text-end font-monospace' : 'fw-medium'}`"
                @focus="active = { r, c }"
                @update:model-value="updateCell(r, c, $event)"
              />
            </td>
            <td class="text-end font-monospace align-middle fw-medium bg-1">${{ rowSum(r).toLocaleString() }}</td>
          </tr>
        </tbody>
        <tfoot>
          <tr class="bg-1 fw-semibold">
            <td class="text-center font-monospace small fg-3">Σ</td>
            <td>Subtotal</td>
            <td v-for="c in [1, 2, 3]" :key="c" class="text-end font-monospace">${{ colSum(c).toLocaleString() }}</td>
            <td class="text-end font-monospace">${{ (colSum(1) + colSum(2) + colSum(3)).toLocaleString() }}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  </main>
</template>
