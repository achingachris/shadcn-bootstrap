<script setup lang="ts">
import { computed, ref } from "vue";
import { Badge } from "@/components/ui/badge";
import { Chip } from "@/components/ui/chip";

const events = [
  { id: "e1", date: "May 2 · 14:15", kind: "Release", title: "v2.18.0 promoted to production", note: "Rolled out across us-east, eu-west, and ap-south with zero failed health checks." },
  { id: "e2", date: "May 2 · 11:40", kind: "Incident", title: "Webhook queue latency spike resolved", note: "Scaled Frankfurt consumer pool from 8 to 14 workers." },
  { id: "e3", date: "May 1 · 17:05", kind: "Security", title: "Quarterly SOC 2 access review completed", note: "100% of production IAM roles attested and logged." },
  { id: "e4", date: "Apr 29 · 09:30", kind: "Release", title: "Bootstrap 6 alpha.2 token bridge shipped", note: "Updated radius utilities and color-mix surface tokens." },
];

const kinds = ["All", "Release", "Incident", "Security"];
const filter = ref("All");
const visible = computed(() => (filter.value === "All" ? events : events.filter((e) => e.kind === filter.value)));
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 54rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Release log</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Timeline</h1>
      </div>
      <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter timeline">
        <!-- Controlled, as in React: clicking the selected chip keeps it selected. -->
        <Chip
          v-for="kind in kinds"
          :key="kind"
          variant="outline"
          :pressed="filter === kind"
          @update:pressed="filter = kind"
        >
          {{ kind }}
        </Chip>
      </div>
    </header>

    <ol
      class="list-unstyled mb-0 position-relative"
      style="border-inline-start: 1px solid var(--border); padding-inline-start: 1.5rem"
    >
      <li v-for="event in visible" :key="event.id" class="pb-5 position-relative">
        <span
          aria-hidden="true"
          style="position: absolute; inset-inline-start: -1.8125rem; top: 0.35rem; width: 0.625rem; height: 0.625rem; border-radius: 9999px; background: var(--foreground)"
        />
        <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
          <span class="fg-3 small font-monospace">{{ event.date }}</span>
          <Badge :variant="event.kind === 'Incident' ? 'destructive' : 'outline'">{{ event.kind }}</Badge>
        </div>
        <h2 class="h6 mb-1">{{ event.title }}</h2>
        <p class="fg-3 small mb-0">{{ event.note }}</p>
      </li>
    </ol>
  </main>
</template>
