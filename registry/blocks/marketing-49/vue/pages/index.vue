<script setup lang="ts">
const entries = [
  { date: "May 2", kind: "New", title: "Guests", body: "Invite someone to a single project. They sign in, see that project, and nothing else." },
  { date: "Apr 18", kind: "Improved", title: "The Friday note", body: "It now lists what closed, not only what opened. You can still edit every sentence." },
  { date: "Mar 30", kind: "Fixed", title: "Reviews on a phone", body: "Approving a change no longer jumps the page back to the top." },
];
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="visually-hidden">What changed in 2026</h2>
    <div class="d-flex flex-column">
      <article
        v-for="entry in entries"
        :key="entry.title"
        class="d-flex flex-column md:flex-row gap-3 md:gap-5 border-top py-4"
      >
        <p class="mb-0" style="width: 7rem; flex-shrink: 0; font-variant-numeric: tabular-nums; font-size: 1.25rem">
          {{ entry.date }}
        </p>
        <div>
          <p class="fg-3 small mb-1">{{ entry.kind }}</p>
          <h3 class="h4 mb-2">{{ entry.title }}</h3>
          <p class="mb-0" style="max-width: 36rem">{{ entry.body }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
