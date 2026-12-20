<script setup lang="ts">
import { computed, ref } from "vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const milestones = [
  { name: "Bootstrap 6 token bridge", owner: "Design Systems", start: 0, span: 3, status: "Done" },
  { name: "App Shell & Dashboard blocks", owner: "Core UI", start: 2, span: 4, status: "In progress" },
  { name: "Vue 3 & Angular 20 CLI", owner: "Tooling", start: 4, span: 4, status: "In progress" },
  { name: "Enterprise audit exports", owner: "Security", start: 6, span: 3, status: "Planned" },
  { name: "v1.0 stable release", owner: "Release", start: 9, span: 3, status: "Planned" },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const half = ref<"full" | "h1" | "h2">("full");
const startCol = computed(() => (half.value === "h2" ? 6 : 0));
const colCount = computed(() => (half.value === "full" ? 12 : 6));
const visibleMonths = computed(() => months.slice(startCol.value, startCol.value + colCount.value));

const rows = computed(() =>
  milestones.map((item) => {
    const barStart = Math.max(item.start, startCol.value);
    const barEnd = Math.min(item.start + item.span, startCol.value + colCount.value);
    const leftPct = ((barStart - startCol.value) / colCount.value) * 100;
    const widthPct = ((barEnd - barStart) / colCount.value) * 100;
    return {
      item,
      visible: barEnd > barStart,
      style: {
        top: "0.75rem",
        height: "1.75rem",
        insetInlineStart: `${leftPct}%`,
        width: `${widthPct}%`,
        borderRadius: "var(--radius)",
        background:
          item.status === "Done" ? "var(--chart-2)" : item.status === "In progress" ? "var(--foreground)" : "var(--muted)",
        color: item.status === "Planned" ? "var(--foreground)" : "var(--background)",
      },
    };
  }),
);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">2026 Delivery plan</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Gantt roadmap</h1>
      </div>
      <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)" role="group" aria-label="Timeframe zoom">
        <Button type="button" size="sm" :variant="half === 'full' ? 'default' : 'ghost'" @click="half = 'full'">Full year</Button>
        <Button type="button" size="sm" :variant="half === 'h1' ? 'default' : 'ghost'" @click="half = 'h1'">H1</Button>
        <Button type="button" size="sm" :variant="half === 'h2' ? 'default' : 'ghost'" @click="half = 'h2'">H2</Button>
      </div>
    </header>

    <div class="border overflow-x-auto" style="border-radius: var(--radius)">
      <div style="min-width: 46rem">
        <div class="d-flex border-bottom bg-1 small fg-3 fw-medium">
          <div class="p-3 border-end" style="width: 16rem; flex-shrink: 0">Initiative</div>
          <div class="flex-fill" :style="{ display: 'grid', gridTemplateColumns: `repeat(${colCount}, 1fr)` }">
            <div v-for="month in visibleMonths" :key="month" class="p-3 text-center border-end font-monospace">
              {{ month }}
            </div>
          </div>
        </div>

        <div v-for="row in rows" :key="row.item.name" class="d-flex border-bottom align-items-center">
          <div class="p-3 border-end" style="width: 16rem; flex-shrink: 0">
            <span class="fw-medium small d-block">{{ row.item.name }}</span>
            <span class="fg-3" style="font-size: 0.75rem">{{ row.item.owner }}</span>
          </div>
          <div class="flex-fill position-relative px-2" style="height: 3.25rem">
            <div
              v-if="row.visible"
              class="position-absolute d-flex align-items-center justify-content-between px-2 small"
              :style="row.style"
            >
              <span class="text-truncate fw-medium" style="font-size: 0.75rem">{{ row.item.status }}</span>
            </div>
            <span v-else class="fg-3 small d-flex align-items-center h-100">Outside window</span>
          </div>
        </div>
      </div>
    </div>

    <footer class="d-flex flex-wrap gap-2 small">
      <Badge variant="secondary">Done</Badge>
      <Badge variant="default">In progress</Badge>
      <Badge variant="outline">Planned</Badge>
    </footer>
  </main>
</template>
