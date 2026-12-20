<script setup lang="ts">
import { ref } from "vue";
import { Bookmark, Plus } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Chip, ChipRemove } from "@/components/ui/chip";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Filter = { id: string; label: string };

const views = [
  { id: "mine", label: "Assigned to me", filters: [{ id: "assignee", label: "Assignee: You" }] },
  {
    id: "bugs",
    label: "Open bugs",
    filters: [
      { id: "type", label: "Type: Bug" },
      { id: "status", label: "Status: Open" },
    ],
  },
];

const filters = ref<Filter[]>([
  { id: "status", label: "Status: Open" },
  { id: "priority", label: "Priority: High" },
]);
const activeView = ref<string | null>(null);

function addFilter(value: string | undefined) {
  const labels: Record<string, string> = {
    assignee: "Assignee: You",
    type: "Type: Bug",
    label: "Label: forms",
  };
  if (!value || filters.value.some((f) => f.id === value)) return;
  filters.value = [...filters.value, { id: value, label: labels[value] }];
  activeView.value = null;
}

function removeFilter(id: string) {
  filters.value = filters.value.filter((f) => f.id !== id);
  activeView.value = null;
}

function clearFilters() {
  filters.value = [];
  activeView.value = null;
}

function applyView(view: (typeof views)[number]) {
  activeView.value = view.id;
  filters.value = view.filters;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 48rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Issues</h1>
      <p class="fg-3 mb-0">Chip filters and saved views share the same bar.</p>
    </header>

    <div class="d-flex flex-wrap align-items-center gap-2">
      <Select @update:model-value="addFilter">
        <SelectTrigger aria-label="Add filter" class="w-auto">
          <Plus :size="14" aria-hidden="true" />
          <SelectValue placeholder="Add filter" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="assignee">Assignee</SelectItem>
          <SelectItem value="type">Type</SelectItem>
          <SelectItem value="label">Label</SelectItem>
        </SelectContent>
      </Select>

      <Chip v-for="filter in filters" :key="filter.id" variant="outline">
        {{ filter.label }}<ChipRemove :aria-label="`Remove ${filter.label}`" @click="removeFilter(filter.id)" />
      </Chip>

      <Button v-if="filters.length > 0" type="button" size="sm" variant="ghost" @click="clearFilters">Clear</Button>
    </div>

    <section>
      <h2 class="h6 mb-2">Saved views</h2>
      <div class="d-flex flex-wrap gap-2">
        <Button
          v-for="view in views"
          :key="view.id"
          type="button"
          size="sm"
          :variant="activeView === view.id ? 'default' : 'outline'"
          @click="applyView(view)"
        >
          <Bookmark :size="14" aria-hidden="true" />
          {{ view.label }}
        </Button>
      </div>
    </section>

    <p class="small fg-3 mb-0" role="status">
      Showing issues matching {{ filters.length || "no" }} {{ filters.length === 1 ? "filter" : "filters" }}.
    </p>
  </main>
</template>
