<script setup lang="ts">
const points = [
  ["01", "A project, not a pile of files", "The note, the files, and the decision stay together."],
  ["02", "A review that ends", "Someone approves it, and the thread closes. The history stays."],
  ["03", "A week you can read", "Friday writes itself from what actually changed."],
  ["04", "A guest when you need one", "Invite a client to one project. They never see the rest."],
] as const;
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="mb-5" style="letter-spacing: -0.03em">Four reasons teams stay</h2>
    <ol class="list-unstyled mb-0">
      <li
        v-for="[index, title, body] in points"
        :key="index"
        class="d-grid gap-3 py-4 border-top"
        style="grid-template-columns: 4rem 1fr"
      >
        <span class="fg-3" style="font-variant-numeric: tabular-nums">{{ index }}</span>
        <div>
          <h3 class="h4 mb-2">{{ title }}</h3>
          <p class="fg-3 mb-0" style="max-width: 36rem">{{ body }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>
