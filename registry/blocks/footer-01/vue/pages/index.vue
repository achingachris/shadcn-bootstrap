<script setup lang="ts">
import SiteFooter from "@/components/SiteFooter.vue";
</script>

<template>
  <div class="d-flex min-vh-100 flex-column">
    <main class="d-flex flex-grow-1 flex-column gap-3 p-7">
      <h1 class="h3 mb-0">Acme Inc</h1>
      <p class="fg-3 mb-0" style="max-width: 36rem">
        The footer sits at the end of the page, with a brand, columns of links, and a bottom row.
      </p>
    </main>
    <SiteFooter />
  </div>
</template>
