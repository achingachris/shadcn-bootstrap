<script setup lang="ts">
const posts = [
  ["The Friday note", "Apr 18, 2026"],
  ["Guests, and what they should not see", "Mar 30, 2026"],
  ["A quieter homepage", "Mar 2, 2026"],
] as const;

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="visually-hidden">Keep reading</h2>
    <ul class="list-unstyled mb-0">
      <li v-for="[title, date] in posts" :key="title" class="border-top">
        <a href="#" class="d-flex flex-wrap justify-content-between gap-2 py-3 text-decoration-none fg-body">
          <span style="font-size: 1.35rem; letter-spacing: -0.03em">{{ title }}</span>
          <span class="fg-3">{{ date }}</span>
        </a>
      </li>
    </ul>
  </section>
</template>
