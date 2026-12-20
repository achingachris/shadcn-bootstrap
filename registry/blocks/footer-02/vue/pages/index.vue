<script setup lang="ts">
import SiteFooter from "@/components/SiteFooter.vue";
</script>

<template>
  <div class="d-flex min-vh-100 flex-column bg-2">
    <main class="d-flex flex-grow-1 flex-column gap-4 p-7">
      <h1 class="h3 mb-0">Acme Inc</h1>
      <p class="fg-3 mb-0" style="max-width: 36rem">
        The footer floats inset from the edges and stays at the bottom while the page scrolls.
      </p>
      <div class="rounded-7 bg-body" style="height: 16rem" />
      <div class="rounded-7 bg-body" style="height: 16rem" />
    </main>
    <SiteFooter />
  </div>
</template>
