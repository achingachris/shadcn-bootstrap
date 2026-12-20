<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";

const jobs = [
  ["Product designer", "Design", "Nairobi", "Full time"],
  ["Support", "Company", "Remote", "Full time"],
  ["Backend engineer", "Engineering", "Nairobi", "Full time"],
  ["Writer", "Editorial", "Remote", "Contract"],
];
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="mb-4" style="letter-spacing: -0.03em">Open roles</h2>
    <ul class="list-unstyled mb-0">
      <li v-for="[title, team, place, kind] in jobs" :key="title" class="border-top">
        <a
          href="#"
          class="d-flex flex-wrap align-items-baseline justify-content-between gap-3 py-4 text-decoration-none fg-body"
          style="cursor: pointer"
        >
          <span class="h4 mb-0">{{ title }}</span>
          <span class="d-flex align-items-center gap-3 fg-3">
            {{ team }}
            <span aria-hidden="true">/</span>
            {{ place }}
            <span aria-hidden="true">/</span>
            {{ kind }}
            <ArrowRight :size="16" aria-hidden="true" />
          </span>
        </a>
      </li>
    </ul>
  </section>
</template>
