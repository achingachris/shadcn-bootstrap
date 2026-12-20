<script setup lang="ts">
import { computed, ref } from "vue";
import { ArrowUpDown, ChevronLeft, ChevronRight, Columns3, Search, Trash } from "@lucide/vue";

import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Chip } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface RowData {
  id: string;
  name: string;
  owner: string;
  status: "Active" | "Paused" | "Review";
  region: string;
  mrr: number;
}

const seed: RowData[] = [
  { id: "ACC-101", name: "Northwind Health", owner: "Amara Osei", status: "Active", region: "us-east", mrr: 4800 },
  { id: "ACC-102", name: "Kestrel Labs", owner: "Noah Kim", status: "Active", region: "eu-west", mrr: 2100 },
  { id: "ACC-103", name: "Solstice Freight", owner: "Priya Nair", status: "Review", region: "us-west", mrr: 3400 },
  { id: "ACC-104", name: "Veridian Media", owner: "Claire Dubois", status: "Paused", region: "eu-west", mrr: 950 },
  { id: "ACC-105", name: "Alder & Pine", owner: "Tomasz Kowalski", status: "Active", region: "ap-south", mrr: 6200 },
  { id: "ACC-106", name: "Mariner Robotics", owner: "Amara Osei", status: "Review", region: "us-east", mrr: 5100 },
  { id: "ACC-107", name: "Harbor Grid", owner: "Priya Nair", status: "Active", region: "eu-west", mrr: 2900 },
  { id: "ACC-108", name: "Cinder Analytics", owner: "Noah Kim", status: "Paused", region: "us-west", mrr: 1400 },
];

const statusFilters = ["All", "Active", "Review", "Paused"] as const;
const pageSize = 5;

const rows = ref<RowData[]>(seed);
const query = ref("");
const status = ref<"All" | RowData["status"]>("All");
const sortBy = ref<"name" | "mrr">("mrr");
const sortDir = ref<"asc" | "desc">("desc");
const selected = ref<string[]>([]);
const showRegion = ref(true);
const showOwner = ref(true);
const page = ref(1);

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return rows.value
    .filter(
      (r) =>
        (status.value === "All" || r.status === status.value) &&
        (!q || r.name.toLowerCase().includes(q) || r.id.toLowerCase().includes(q)),
    )
    .sort((a, b) => {
      const cmp = sortBy.value === "mrr" ? a.mrr - b.mrr : a.name.localeCompare(b.name);
      return sortDir.value === "asc" ? cmp : -cmp;
    });
});

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)));
const currentPage = computed(() => Math.min(page.value, totalPages.value));
const pageRows = computed(() => filtered.value.slice((currentPage.value - 1) * pageSize, currentPage.value * pageSize));

function toggleSort(col: "name" | "mrr") {
  if (sortBy.value === col) sortDir.value = sortDir.value === "asc" ? "desc" : "asc";
  else {
    sortBy.value = col;
    sortDir.value = "asc";
  }
}

const allPageSelected = computed(
  () => pageRows.value.length > 0 && pageRows.value.every((r) => selected.value.includes(r.id)),
);

function toggleAll(checked: boolean) {
  const ids = pageRows.value.map((r) => r.id);
  selected.value = checked
    ? Array.from(new Set([...selected.value, ...ids]))
    : selected.value.filter((id) => !ids.includes(id));
}

function toggleRow(id: string, checked: boolean) {
  selected.value = checked ? [...selected.value, id] : selected.value.filter((x) => x !== id);
}

function archiveSelected() {
  rows.value = rows.value.filter((r) => !selected.value.includes(r.id));
  selected.value = [];
}

function onSearch(value: string | number | undefined) {
  query.value = String(value ?? "");
  page.value = 1;
}

function setStatus(s: (typeof statusFilters)[number]) {
  status.value = s;
  page.value = 1;
}

function badgeVariant(s: RowData["status"]): BadgeVariant {
  return s === "Active" ? "secondary" : s === "Review" ? "default" : "outline";
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Accounts</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Data table</h1>
      </div>
      <div class="d-flex flex-wrap align-items-center gap-2">
        <Button type="button" size="sm" :variant="showOwner ? 'secondary' : 'outline'" @click="showOwner = !showOwner">
          <Columns3 :size="14" aria-hidden="true" />
          Owner
        </Button>
        <Button type="button" size="sm" :variant="showRegion ? 'secondary' : 'outline'" @click="showRegion = !showRegion">
          <Columns3 :size="14" aria-hidden="true" />
          Region
        </Button>
      </div>
    </header>

    <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
      <InputGroup style="max-width: 18rem">
        <InputGroupAddon>
          <Search :size="14" aria-hidden="true" />
        </InputGroupAddon>
        <Input
          type="search"
          :model-value="query"
          placeholder="Search accounts..."
          aria-label="Search accounts"
          @update:model-value="onSearch"
        />
      </InputGroup>

      <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        <!-- Controlled, as in React: clicking the selected chip keeps it selected. -->
        <Chip
          v-for="s in statusFilters"
          :key="s"
          variant="outline"
          :pressed="status === s"
          @update:pressed="setStatus(s)"
        >
          {{ s }}
        </Chip>
      </div>
    </div>

    <div
      v-if="selected.length > 0"
      class="bg-1 border px-3 py-2 d-flex flex-wrap align-items-center justify-content-between gap-2 small"
      style="border-radius: var(--radius)"
    >
      <span class="fw-medium">{{ selected.length }} selected</span>
      <div class="d-flex gap-2">
        <Button type="button" size="sm" variant="outline" @click="selected = []">Clear selection</Button>
        <Button type="button" size="sm" variant="destructive" @click="archiveSelected">
          <Trash :size="14" aria-hidden="true" />
          Remove selected
        </Button>
      </div>
    </div>

    <div class="border" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead style="width: 2.5rem">
              <Checkbox
                :model-value="allPageSelected"
                aria-label="Select visible rows"
                @update:model-value="toggleAll(Boolean($event))"
              />
            </TableHead>
            <TableHead>ID</TableHead>
            <TableHead>
              <button
                type="button"
                class="btn btn-sm btn-text p-0 d-inline-flex align-items-center gap-1 fw-medium"
                @click="toggleSort('name')"
              >
                Account
                <ArrowUpDown :size="13" aria-hidden="true" />
              </button>
            </TableHead>
            <TableHead v-if="showOwner">Owner</TableHead>
            <TableHead v-if="showRegion">Region</TableHead>
            <TableHead>Status</TableHead>
            <TableHead class="text-end">
              <button
                type="button"
                class="btn btn-sm btn-text p-0 d-inline-flex align-items-center gap-1 fw-medium"
                @click="toggleSort('mrr')"
              >
                MRR
                <ArrowUpDown :size="13" aria-hidden="true" />
              </button>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="row in pageRows" :key="row.id">
            <TableCell>
              <Checkbox
                :model-value="selected.includes(row.id)"
                :aria-label="`Select ${row.name}`"
                @update:model-value="toggleRow(row.id, Boolean($event))"
              />
            </TableCell>
            <TableCell class="font-monospace small fg-3">{{ row.id }}</TableCell>
            <TableCell class="fw-medium">{{ row.name }}</TableCell>
            <TableCell v-if="showOwner" class="small">{{ row.owner }}</TableCell>
            <TableCell v-if="showRegion" class="font-monospace small fg-3">{{ row.region }}</TableCell>
            <TableCell>
              <Badge :variant="badgeVariant(row.status)">{{ row.status }}</Badge>
            </TableCell>
            <TableCell class="text-end font-monospace">${{ row.mrr.toLocaleString() }}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <footer class="d-flex flex-wrap align-items-center justify-content-between gap-2 small fg-3">
      <span>
        Showing {{ pageRows.length }} of {{ filtered.length }} accounts · Page {{ currentPage }} of {{ totalPages }}
      </span>
      <div class="d-flex gap-2">
        <Button type="button" size="sm" variant="outline" :disabled="currentPage <= 1" @click="page--">
          <ChevronLeft :size="14" aria-hidden="true" />
          Previous
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          :disabled="currentPage >= totalPages"
          @click="page++"
        >
          Next
          <ChevronRight :size="14" aria-hidden="true" />
        </Button>
      </div>
    </footer>
  </main>
</template>
