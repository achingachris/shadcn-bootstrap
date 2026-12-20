<script setup lang="ts">
import { computed, ref } from "vue";

import { Button } from "@/components/ui/button";

const stories = [
  "How Northwind shipped a redesign in six weeks",
  "A quieter way to write release notes",
  "What we changed in billing",
  "Interview with the support team",
  "The checklist we use before a launch",
  "Notes from the Lagos offsite",
  "Why the homepage lost its carousel",
  "A short guide to workspace roles",
];

const count = ref(3);
const done = computed(() => count.value >= stories.length);

function loadMore() {
  count.value = Math.min(stories.length, count.value + 3);
}
</script>

<template>
  <div class="d-flex min-vh-100 flex-column gap-4 p-7">
    <div>
      <h1 class="h3 mb-2">Journal</h1>
      <p class="fg-3 mb-0">Showing {{ Math.min(count, stories.length) }} of {{ stories.length }}.</p>
    </div>
    <ul class="list-unstyled d-grid gap-3 mb-0" style="max-width: 36rem">
      <li v-for="title in stories.slice(0, count)" :key="title" class="rounded-6 border p-4">
        <h2 class="h6 mb-1">{{ title }}</h2>
        <p class="fg-3 mb-0">A short note, long enough to scan and short enough to skip.</p>
      </li>
    </ul>
    <div>
      <Button :variant="done ? 'outline' : 'default'" :disabled="done" @click="loadMore">
        {{ done ? "You're all caught up" : "Load more" }}
      </Button>
    </div>
  </div>
</template>
