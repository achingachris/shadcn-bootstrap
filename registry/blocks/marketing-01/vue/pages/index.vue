<script setup lang="ts">
const logos = ["Northwind", "Lumen", "Harbor", "Fieldnote", "Kinship", "Parcel", "Relay", "Oak"];
</script>

<template>
  <section class="px-7 py-11">
    <p class="fg-3 small mb-4">Used by teams who already shipped this quarter</p>
    <ul class="d-flex flex-wrap align-items-center gap-4 lg:gap-5 list-unstyled mb-0">
      <li
        v-for="name in logos"
        :key="name"
        class="fw-semibold"
        style="font-size: 1.35rem; letter-spacing: -0.04em; opacity: 0.72"
      >
        {{ name }}
      </li>
    </ul>
  </section>
</template>
