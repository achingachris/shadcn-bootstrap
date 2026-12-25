<script setup lang="ts">
import { ref } from "vue";
import { RotateCcw, Search } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Chip, ChipRemove } from "@/components/ui/chip";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

const sampleFilters = ["Status: Archived", "Owner: Mei Lin", 'Query: "quarterly"'];

const filters = ref([...sampleFilters]);

function remove(filter: string) {
  filters.value = filters.value.filter((item) => item !== filter);
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7">
    <div class="w-100 d-flex flex-column gap-4" style="max-width: 38rem">
      <div v-if="filters.length > 0" class="d-flex flex-wrap align-items-center gap-2">
        <span class="fg-3 small">Active filters:</span>
        <Chip v-for="filter in filters" :key="filter" variant="outline">
          {{ filter }}
          <ChipRemove :aria-label="`Remove ${filter}`" @click="remove(filter)" />
        </Chip>
      </div>

      <Empty class="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Search :size="20" aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle>
            {{ filters.length === 0 ? "Filters cleared" : "No matching records" }}
          </EmptyTitle>
          <EmptyDescription>
            {{
              filters.length === 0
                ? "All 42 project briefs are now visible again."
                : "Try removing a filter or checking for typos in your search query."
            }}
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button v-if="filters.length > 0" type="button" variant="outline" @click="filters = []">
            <RotateCcw :size="14" aria-hidden="true" />
            Reset all filters
          </Button>
          <Button v-else type="button" variant="outline" @click="filters = [...sampleFilters]">
            Restore sample filters
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  </main>
</template>
