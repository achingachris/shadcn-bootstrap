<script setup lang="ts">
import { ref } from "vue";
import { Check, ChevronDown, ChevronRight, Pencil, X } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface FlagRow {
  key: string;
  rollout: number;
  owner: string;
  updated: string;
  notes: string;
}

const seed: FlagRow[] = [
  { key: "checkout.express_ach", rollout: 100, owner: "Billing", updated: "2h ago", notes: "Enabled for all US accounts after latency check." },
  { key: "editor.realtime_cursors", rollout: 45, owner: "Workspace", updated: "Yesterday", notes: "Gradual ramp across Team and Enterprise tiers." },
  { key: "webhooks.batch_v2", rollout: 15, owner: "Platform", updated: "3d ago", notes: "Canary testing in eu-west before global rollout." },
  { key: "search.semantic_rank", rollout: 0, owner: "Core", updated: "1w ago", notes: "Holding for index rebuild on Sunday." },
];

const rows = ref<FlagRow[]>(seed);
const expanded = ref<string | null>("checkout.express_ach");
const editingKey = ref<string | null>(null);
// A number input's v-model gives a number; the draft keeps whatever the field holds.
const draftRollout = ref<string | number>("");
const draftOwner = ref<string | number>("");

function startEdit(row: FlagRow) {
  editingKey.value = row.key;
  draftRollout.value = String(row.rollout);
  draftOwner.value = row.owner;
}

function saveEdit(key: string) {
  const pct = Math.min(100, Math.max(0, Number(draftRollout.value) || 0));
  const owner = String(draftOwner.value);
  rows.value = rows.value.map((r) => (r.key === key ? { ...r, rollout: pct, owner: owner || r.owner, updated: "Just now" } : r));
  editingKey.value = null;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 68rem">
    <header>
      <p class="fg-3 small mb-1">Feature flags</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Expandable rows and inline edit</h1>
    </header>

    <div class="border" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead style="width: 2.5rem" />
            <TableHead>Flag key</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead class="text-end">Rollout</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead class="text-end">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <template v-for="row in rows" :key="row.key">
            <TableRow>
              <TableCell>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  :aria-expanded="expanded === row.key"
                  :aria-label="`Expand ${row.key}`"
                  @click="expanded = expanded === row.key ? null : row.key"
                >
                  <ChevronDown v-if="expanded === row.key" :size="14" aria-hidden="true" />
                  <ChevronRight v-else :size="14" aria-hidden="true" />
                </Button>
              </TableCell>
              <TableCell class="font-monospace small fw-medium">{{ row.key }}</TableCell>
              <TableCell>
                <Input v-if="editingKey === row.key" v-model="draftOwner" aria-label="Owner" style="max-width: 9rem" />
                <Badge v-else variant="outline">{{ row.owner }}</Badge>
              </TableCell>
              <TableCell class="text-end font-monospace">
                <Input
                  v-if="editingKey === row.key"
                  v-model="draftRollout"
                  type="number"
                  min="0"
                  max="100"
                  aria-label="Rollout percentage"
                  class="ms-auto"
                  style="max-width: 5.5rem"
                />
                <template v-else>{{ row.rollout }}%</template>
              </TableCell>
              <TableCell class="fg-3 small">{{ row.updated }}</TableCell>
              <TableCell class="text-end">
                <div v-if="editingKey === row.key" class="d-inline-flex gap-1">
                  <Button type="button" size="icon-sm" aria-label="Save row" @click="saveEdit(row.key)">
                    <Check :size="14" aria-hidden="true" />
                  </Button>
                  <Button type="button" size="icon-sm" variant="outline" aria-label="Cancel edit" @click="editingKey = null">
                    <X :size="14" aria-hidden="true" />
                  </Button>
                </div>
                <Button v-else type="button" size="sm" variant="ghost" @click="startEdit(row)">
                  <Pencil :size="13" aria-hidden="true" />
                  Edit
                </Button>
              </TableCell>
            </TableRow>
            <TableRow v-if="expanded === row.key" class="bg-1">
              <TableCell colspan="6" class="small fg-3">
                <strong class="fg-body">Release note:</strong> {{ row.notes }}
              </TableCell>
            </TableRow>
          </template>
        </TableBody>
      </Table>
    </div>
  </main>
</template>
