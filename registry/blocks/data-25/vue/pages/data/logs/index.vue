<script setup lang="ts">
import { computed, ref } from "vue";
import { ChevronDown, ChevronRight, Search } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Chip } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";

type Level = "All" | "INFO" | "WARN" | "ERROR";

const entries = [
  { id: "l1", ts: "12:41:02.114", level: "INFO" as const, service: "edge-proxy", message: "TLS handshake completed", payload: { region: "eu-west-1", protocol: "h3", ms: 14 } },
  { id: "l2", ts: "12:41:03.890", level: "WARN" as const, service: "webhook-worker", message: "Retry scheduled after 429 from target", payload: { attempt: 2, tenant: "org_northwind", backoffMs: 4000 } },
  { id: "l3", ts: "12:41:05.004", level: "ERROR" as const, service: "billing-sync", message: "Stripe webhook signature mismatch", payload: { eventId: "evt_91x8a", status: 400, secretVersion: "v3" } },
  { id: "l4", ts: "12:41:06.422", level: "INFO" as const, service: "auth-gateway", message: "SCIM directory delta synced", payload: { added: 3, updated: 1, removed: 0 } },
];

const levels: Level[] = ["All", "INFO", "WARN", "ERROR"];

const level = ref<Level>("All");
const query = ref("");
const openId = ref<string | null>("l3");

const visible = computed(() =>
  entries.filter(
    (entry) =>
      (level.value === "All" || entry.level === level.value) &&
      (entry.message.toLowerCase().includes(query.value.toLowerCase()) ||
        entry.service.toLowerCase().includes(query.value.toLowerCase())),
  ),
);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 70rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Production stream</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Logs viewer</h1>
      </div>
      <div class="d-flex flex-wrap align-items-center gap-2">
        <InputGroup style="width: 15rem">
          <InputGroupAddon>
            <Search :size="14" aria-hidden="true" />
          </InputGroupAddon>
          <Input v-model="query" placeholder="Filter logs..." aria-label="Filter logs" />
        </InputGroup>
        <Chip v-for="lvl in levels" :key="lvl" variant="outline" :pressed="level === lvl" @update:pressed="level = lvl">
          {{ lvl }}
        </Chip>
      </div>
    </header>

    <div class="border font-monospace small" style="border-radius: var(--radius)">
      <div v-for="(entry, idx) in visible" :key="entry.id" :class="idx > 0 ? 'border-top' : ''">
        <button
          type="button"
          :aria-expanded="openId === entry.id"
          class="w-100 text-start border-0 bg-transparent px-3 py-2 d-flex flex-wrap align-items-center gap-3"
          style="cursor: pointer"
          @click="openId = openId === entry.id ? null : entry.id"
        >
          <ChevronDown v-if="openId === entry.id" :size="14" aria-hidden="true" />
          <ChevronRight v-else :size="14" aria-hidden="true" />
          <span class="fg-3">{{ entry.ts }}</span>
          <Badge :variant="entry.level === 'ERROR' ? 'destructive' : entry.level === 'WARN' ? 'default' : 'outline'">
            {{ entry.level }}
          </Badge>
          <span class="fg-3">{{ entry.service }}</span>
          <span class="fg-body">{{ entry.message }}</span>
        </button>
        <pre
          v-if="openId === entry.id"
          class="m-0 px-4 py-3 bg-1 border-top overflow-x-auto"
          style="font-size: 0.78rem"
        >{{ JSON.stringify(entry.payload, null, 2) }}</pre>
      </div>
    </div>
  </main>
</template>
