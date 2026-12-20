<script setup lang="ts">
const apps = ["Relay", "Parcel", "Harbor", "Fieldnote", "Kinship", "Lumen", "Northwind", "Oak"];
</script>

<template>
  <section class="px-7 py-11">
    <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
      <h2 class="mb-0" style="letter-spacing: -0.03em">Already connected</h2>
      <a href="#" class="fw-medium" style="cursor: pointer">The directory</a>
    </div>
    <ul class="d-grid grid-cols-2 md:grid-cols-4 list-unstyled mb-0 border-top">
      <li v-for="name in apps" :key="name">
        <a href="#" class="d-flex align-items-center gap-3 py-4 text-decoration-none fg-body border-bottom" style="cursor: pointer">
          <span
            class="d-flex align-items-center justify-content-center fw-semibold rounded-circle border"
            style="width: 2.25rem; height: 2.25rem"
            aria-hidden="true"
          >{{ name.slice(0, 1) }}</span>
          {{ name }}
        </a>
      </li>
    </ul>
  </section>
</template>
