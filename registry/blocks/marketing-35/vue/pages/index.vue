<script setup lang="ts">
const facts = [
  ["2019", "First project"],
  ["18k", "Teams today"],
  ["Nairobi", "Home"],
];
</script>

<template>
  <section class="d-flex flex-column justify-content-between gap-5 px-7 py-11" style="min-height: 70vh">
    <h2
      class="mb-0"
      style="max-width: 40rem; font-size: clamp(2.25rem, 5vw, 3.75rem); letter-spacing: -0.045em; line-height: 1.05"
    >
      Make the quiet version of the work the one people open.
    </h2>
    <div class="d-flex flex-column gap-4" style="max-width: 36rem">
      <p class="mb-0">Acme started because the plan lived in three tools and the decision lived in none of them.</p>
      <p class="fg-3 mb-0">We are a small team in Nairobi. We answer the mail ourselves, and we ship on Fridays.</p>
    </div>
    <dl class="d-flex flex-wrap gap-5 mb-0 border-top pt-4">
      <div v-for="[value, label] in facts" :key="label">
        <dt class="fw-semibold" style="font-size: 1.75rem; letter-spacing: -0.04em">{{ value }}</dt>
        <dd class="fg-3 mb-0">{{ label }}</dd>
      </div>
    </dl>
  </section>
</template>
