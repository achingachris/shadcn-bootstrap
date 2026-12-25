<script setup lang="ts">
import { ref } from "vue";
import { Play, RotateCcw } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

const historySeed = [
  { id: "h1", sql: "SELECT id, name, health FROM projects ORDER BY updated_at DESC LIMIT 20;", ms: 42 },
  { id: "h2", sql: "SELECT date_trunc('day', created_at), count(*) FROM deployments GROUP BY 1;", ms: 118 },
  { id: "h3", sql: "EXPLAIN ANALYZE SELECT * FROM tasks WHERE status = 'open';", ms: 67 },
];

const resultRows = [
  { id: "p1", name: "Blocks catalog", health: "On track" },
  { id: "p2", name: "Theme generator", health: "At risk" },
  { id: "p3", name: "Docs coverage", health: "On track" },
  { id: "p4", name: "CLI scaffolding", health: "Blocked" },
];

const sql = ref(historySeed[0].sql);
const history = ref(historySeed);
const running = ref(false);
const hasResults = ref(true);
const lastMs = ref(42);

function run() {
  const clean = sql.value.trim();
  if (!clean) return;
  running.value = true;
  window.setTimeout(() => {
    const ms = 30 + Math.floor(Math.random() * 90);
    lastMs.value = ms;
    hasResults.value = true;
    history.value = [{ id: `h${Date.now()}`, sql: clean, ms }, ...history.value].slice(0, 8);
    running.value = false;
  }, 350);
}

function pick(item: (typeof historySeed)[number]) {
  sql.value = item.sql;
  hasResults.value = false;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 78rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Database · production replica</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">SQL console</h1>
      </div>
      <div class="d-flex gap-2">
        <Button type="button" size="sm" variant="outline" @click="sql = ''">
          <RotateCcw :size="14" aria-hidden="true" />
          Clear
        </Button>
        <Button type="button" size="sm" :disabled="running || !sql.trim()" @click="run">
          <Play :size="14" aria-hidden="true" />
          {{ running ? "Running..." : "Run" }}
        </Button>
      </div>
    </header>

    <Row class="g-4">
      <Col :lg="3">
        <section class="border h-100" style="border-radius: var(--radius)">
          <div class="px-3 py-3 border-bottom">
            <h2 class="h6 mb-0">History</h2>
          </div>
          <ul class="list-unstyled mb-0">
            <li v-for="(item, idx) in history" :key="item.id" :class="{ 'border-top': idx > 0 }">
              <button
                type="button"
                class="w-100 text-start border-0 bg-transparent p-3"
                style="cursor: pointer"
                @click="pick(item)"
              >
                <p class="small mb-1 font-monospace text-truncate">{{ item.sql }}</p>
                <span class="fg-3" style="font-size: 0.75rem">{{ item.ms }} ms</span>
              </button>
            </li>
          </ul>
        </section>
      </Col>

      <Col :lg="9" class="d-flex flex-column gap-3">
        <label class="visually-hidden" for="sql-editor">SQL query</label>
        <Textarea id="sql-editor" v-model="sql" :rows="8" class="font-monospace" style="font-size: 0.875rem" />

        <div class="border overflow-x-auto" style="border-radius: var(--radius)">
          <div class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between">
            <h2 class="h6 mb-0">Results</h2>
            <Badge v-if="hasResults" variant="outline">{{ resultRows.length }} rows · {{ lastMs }} ms</Badge>
          </div>
          <p v-if="!hasResults" class="fg-3 small mb-0 p-4">Run a query to see results.</p>
          <Table v-else>
            <TableHeader>
              <TableRow>
                <TableHead>id</TableHead>
                <TableHead>name</TableHead>
                <TableHead>health</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="row in resultRows" :key="row.id">
                <TableCell class="font-monospace small">{{ row.id }}</TableCell>
                <TableCell>{{ row.name }}</TableCell>
                <TableCell>{{ row.health }}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </Col>
    </Row>
  </main>
</template>
