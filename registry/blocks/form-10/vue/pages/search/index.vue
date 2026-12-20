<script setup lang="ts">
import { ref } from "vue";
import { Clock, Search, X } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const initialRecent = ["invoice template", "sidebar nav", "password strength", "date range"];

const scope = ref("all");
const query = ref("");
const recent = ref(initialRecent);
const last = ref<string | null>(null);

function setScope(value: string | undefined) {
  if (value !== undefined) scope.value = value;
}

function setQuery(value: string | number | undefined) {
  query.value = String(value ?? "");
}

function runSearch(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return;
  last.value = `${scope.value}: ${trimmed}`;
  recent.value = [trimmed, ...recent.value.filter((item) => item !== trimmed)].slice(0, 6);
  query.value = "";
}

function remove(item: string) {
  recent.value = recent.value.filter((r) => r !== item);
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Search</h1>
      <p class="fg-3 mb-0">Scope the query, then pick a recent search.</p>
    </header>

    <form class="d-flex flex-column gap-3" @submit.prevent="runSearch(query)">
      <div class="d-flex flex-wrap gap-2">
        <Select :model-value="scope" @update:model-value="setScope">
          <SelectTrigger aria-label="Search scope" class="w-auto">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="docs">Docs</SelectItem>
            <SelectItem value="blocks">Blocks</SelectItem>
            <SelectItem value="components">Components</SelectItem>
          </SelectContent>
        </Select>
        <InputGroup class="flex-grow-1">
          <InputGroupAddon>
            <Search :size="14" aria-hidden="true" />
          </InputGroupAddon>
          <Input
            aria-label="Search query"
            placeholder="Search the library"
            :model-value="query"
            @update:model-value="setQuery"
          />
        </InputGroup>
        <Button type="submit">Search</Button>
      </div>
    </form>

    <p v-if="last" class="small mb-0" role="status">
      Last search: <span class="fw-medium">{{ last }}</span>
    </p>

    <section>
      <div class="d-flex align-items-center justify-content-between mb-2">
        <h2 class="h6 mb-0">Recent</h2>
        <Button type="button" size="sm" variant="ghost" :disabled="!recent.length" @click="recent = []">Clear</Button>
      </div>
      <p v-if="recent.length === 0" class="fg-3 small mb-0">No recent searches.</p>
      <ul v-else class="list-unstyled mb-0 d-flex flex-column">
        <li v-for="item in recent" :key="item" class="d-flex align-items-center gap-2 border-bottom py-2">
          <Clock :size="14" class="fg-3" aria-hidden="true" />
          <button
            type="button"
            class="btn btn-link p-0 text-decoration-none flex-grow-1 text-start"
            @click="runSearch(item)"
          >
            {{ item }}
          </button>
          <Button type="button" size="sm" variant="ghost" :aria-label="`Remove ${item}`" @click="remove(item)">
            <X :size="14" aria-hidden="true" />
          </Button>
        </li>
      </ul>
    </section>
  </main>
</template>
