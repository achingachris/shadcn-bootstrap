<script setup lang="ts">
const stats = [
  ["18k", "teams"],
  ["99.98%", "uptime"],
  ["4.8", "average rating"],
  ["120", "countries"],
] as const;
</script>

<template>
  <section class="px-7 py-11">
    <dl class="d-flex flex-wrap mb-0 border-top border-bottom">
      <div v-for="[value, label] in stats" :key="label" class="py-4 pe-5 me-5 border-end" style="min-width: 9rem">
        <dt
          class="fw-semibold mb-1"
          style="font-size: 2.75rem; letter-spacing: -0.05em; line-height: 1; font-variant-numeric: tabular-nums"
        >
          {{ value }}
        </dt>
        <dd class="fg-3 mb-0">{{ label }}</dd>
      </div>
    </dl>
  </section>
</template>
