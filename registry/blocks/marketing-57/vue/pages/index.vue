<script setup lang="ts">
const offices = [
  ["Nairobi", "The studio", "14 Moi Avenue", "Weekdays, 9 to 5"],
  ["Remote", "The rest of the team", "Wherever the work is", "We overlap on East Africa Time"],
  ["London", "A desk, when we need one", "By appointment", "Write first"],
] as const;
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="visually-hidden">Where to find a person</h2>
    <div class="d-flex flex-column">
      <article
        v-for="[city, name, address, hours] in offices"
        :key="city"
        class="d-flex flex-column lg:flex-row gap-2 lg:gap-5 border-top py-4"
      >
        <h3 class="mb-0" style="flex: 0 0 12rem; font-size: clamp(2rem, 4vw, 2.75rem); letter-spacing: -0.04em">
          {{ city }}
        </h3>
        <div>
          <p class="mb-1">{{ name }}</p>
          <p class="fg-3 mb-1">{{ address }}</p>
          <p class="fg-3 small mb-0">{{ hours }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
