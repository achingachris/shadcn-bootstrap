<script setup lang="ts">
import { computed, ref } from "vue";
import { ArrowUpRight, Search } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const integrations = [
  { name: "GitHub Actions", category: "CI/CD", status: "Connected", events: 14200, note: "Triggers preview builds and status checks on every PR." },
  { name: "Linear", category: "Issues", status: "Connected", events: 3840, note: "Bi-directional sync for release issues and customer tickets." },
  { name: "Stripe Billing", category: "Payments", status: "Connected", events: 9120, note: "Streams subscription invoices and seat overage webhooks." },
  { name: "Datadog", category: "Observability", status: "Available", events: 0, note: "Forwards edge latency traces and 5xx spike alerts." },
];

const query = ref("");
const sort = ref<"name" | "events">("events");

const visible = computed(() => {
  const q = query.value.toLowerCase();
  return integrations
    .filter((i) => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q))
    .sort((a, b) => (sort.value === "events" ? b.events - a.events : a.name.localeCompare(b.name)));
});

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 60rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Integrations</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Card list</h1>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <InputGroup style="width: 15rem">
          <InputGroupAddon>
            <Search :size="14" aria-hidden="true" />
          </InputGroupAddon>
          <Input v-model="query" placeholder="Search..." aria-label="Search integrations" />
        </InputGroup>
        <NativeSelect
          :model-value="sort"
          aria-label="Sort integrations"
          style="width: 10rem"
          @update:model-value="sort = $event === 'name' ? 'name' : 'events'"
        >
          <NativeSelectOption value="events">Most active</NativeSelectOption>
          <NativeSelectOption value="name">Alphabetical</NativeSelectOption>
        </NativeSelect>
      </div>
    </header>

    <div class="d-flex flex-column gap-3">
      <article
        v-for="item in visible"
        :key="item.name"
        class="border p-4 d-flex flex-wrap align-items-center justify-content-between gap-3"
        style="border-radius: var(--radius)"
      >
        <div style="max-width: 36rem">
          <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
            <h2 class="h6 mb-0">{{ item.name }}</h2>
            <Badge variant="outline">{{ item.category }}</Badge>
            <Badge :variant="item.status === 'Connected' ? 'secondary' : 'default'">{{ item.status }}</Badge>
          </div>
          <p class="fg-3 small mb-0">{{ item.note }}</p>
        </div>
        <div class="d-flex align-items-center gap-4">
          <div class="text-end">
            <span class="font-monospace small fw-medium d-block">{{ item.events.toLocaleString() }}</span>
            <span class="fg-3" style="font-size: 0.75rem">events / 30d</span>
          </div>
          <a href="#" class="btn btn-sm btn-outline d-inline-flex align-items-center gap-1">
            Configure
            <ArrowUpRight :size="13" aria-hidden="true" />
          </a>
        </div>
      </article>
    </div>
  </main>
</template>
