<script setup lang="ts">
import { computed, ref } from "vue";
import { Play } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Col, Row } from "@/components/ui/grid";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const dimensions = ["Project", "Owner", "Week"] as const;
const measures = ["Hours", "Tasks closed", "Incidents"] as const;

const raw = [
  { project: "Blocks catalog", owner: "Amara", week: "W10", hours: 38, tasks: 12, incidents: 0 },
  { project: "Blocks catalog", owner: "Noah", week: "W10", hours: 22, tasks: 7, incidents: 1 },
  { project: "Theme generator", owner: "Noah", week: "W10", hours: 18, tasks: 4, incidents: 0 },
  { project: "Docs coverage", owner: "Priya", week: "W11", hours: 30, tasks: 9, incidents: 0 },
  { project: "CLI scaffolding", owner: "Claire", week: "W11", hours: 16, tasks: 3, incidents: 2 },
];

const dims = ref<string[]>(["Project", "Owner"]);
const meas = ref<string[]>(["Hours", "Tasks closed"]);
const ran = ref(true);

// Refs unwrap in the template, so it names the list instead of passing the ref.
function toggle(which: "dims" | "meas", value: string) {
  const list = which === "dims" ? dims : meas;
  list.value = list.value.includes(value) ? list.value.filter((item) => item !== value) : [...list.value, value];
  ran.value = false;
}

const preview = computed(() => {
  if (!ran.value) return [];
  return raw.map((row) => ({
    keys: dims.value.map((dim) => {
      if (dim === "Project") return row.project;
      if (dim === "Owner") return row.owner;
      return row.week;
    }),
    values: meas.value.map((measure) => {
      if (measure === "Hours") return row.hours;
      if (measure === "Tasks closed") return row.tasks;
      return row.incidents;
    }),
  }));
});
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Analytics</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Report builder</h1>
      </div>
      <Button type="button" size="sm" :disabled="dims.length === 0 || meas.length === 0" @click="ran = true">
        <Play :size="14" aria-hidden="true" />
        Run preview
      </Button>
    </header>

    <Row class="g-4">
      <Col :md="4" class="d-flex flex-column gap-4">
        <section class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
          <h2 class="h6 mb-0">Dimensions</h2>
          <label
            v-for="dim in dimensions"
            :key="dim"
            class="d-flex align-items-center gap-2 small"
            style="cursor: pointer"
          >
            <Checkbox :model-value="dims.includes(dim)" @update:model-value="toggle('dims', dim)" />
            {{ dim }}
          </label>
        </section>
        <section class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
          <h2 class="h6 mb-0">Measures</h2>
          <label
            v-for="measure in measures"
            :key="measure"
            class="d-flex align-items-center gap-2 small"
            style="cursor: pointer"
          >
            <Checkbox :model-value="meas.includes(measure)" @update:model-value="toggle('meas', measure)" />
            {{ measure }}
          </label>
        </section>
      </Col>

      <Col :md="8">
        <div class="border overflow-x-auto" style="border-radius: var(--radius)">
          <div class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-2">
            <h2 class="h6 mb-0">Preview</h2>
            <Badge variant="outline">{{ ran ? `${preview.length} rows` : "Stale" }}</Badge>
          </div>
          <p v-if="!ran" class="fg-3 small mb-0 p-4">Selection changed. Run preview to refresh the table.</p>
          <p v-else-if="preview.length === 0" class="fg-3 small mb-0 p-4">Pick at least one dimension and one measure.</p>
          <Table v-else>
            <TableHeader>
              <TableRow>
                <TableHead v-for="dim in dims" :key="dim">{{ dim }}</TableHead>
                <TableHead v-for="measure in meas" :key="measure" class="text-end">{{ measure }}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="(row, index) in preview" :key="index">
                <TableCell v-for="(key, i) in row.keys" :key="`${index}-k-${i}`">{{ key }}</TableCell>
                <TableCell v-for="(value, i) in row.values" :key="`${index}-v-${i}`" class="text-end font-monospace small">
                  {{ value }}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </Col>
    </Row>
  </main>
</template>
