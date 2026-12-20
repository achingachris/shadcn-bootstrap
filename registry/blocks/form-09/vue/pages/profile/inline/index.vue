<script setup lang="ts">
import { ref } from "vue";

import InlineField from "@/components/InlineField.vue";

type Row = { id: string; label: string; value: string };

const rows = ref<Row[]>([
  { id: "title", label: "Job title", value: "Product designer" },
  { id: "location", label: "Location", value: "Mombasa, KE" },
  { id: "timezone", label: "Time zone", value: "Africa/Nairobi" },
]);

function saveRow(id: string, value: string) {
  rows.value = rows.value.map((r) => (r.id === id ? { ...r, value } : r));
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style="max-width: 28rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Inline edit</h1>
      <p class="fg-3 mb-0">Click a row, edit, then Enter or Escape.</p>
    </header>
    <div>
      <InlineField
        v-for="row in rows"
        :key="row.id"
        :label="row.label"
        :value="row.value"
        @save="(value) => saveRow(row.id, value)"
      />
    </div>
  </main>
</template>
