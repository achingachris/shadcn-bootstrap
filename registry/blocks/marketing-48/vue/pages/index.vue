<script setup lang="ts">
const columns = [
  { title: "Now", items: ["Guests on a project", "The Friday note", "SSO"] },
  { title: "Next", items: ["A public roadmap page", "Region choice for new workspaces"] },
  { title: "Later", items: ["Offline reviews", "A desktop app"] },
];
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="mb-5" style="max-width: 16rem">What is real, and what is only a direction</h2>
    <div class="d-grid grid-cols-1 lg:grid-cols-3">
      <div v-for="column in columns" :key="column.title" class="border-top pt-3 pe-4 pb-4">
        <h3 class="fg-3 small fw-medium mb-3">{{ column.title }}</h3>
        <ul class="d-flex flex-column gap-2 list-unstyled mb-0">
          <li
            v-for="item in column.items"
            :key="item"
            :style="column.title === 'Now' ? { fontSize: '1.35rem', letterSpacing: '-0.03em' } : undefined"
          >
            {{ item }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
