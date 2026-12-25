<script setup lang="ts">
import SiteHeader from "@/components/SiteHeader.vue";
</script>

<template>
  <div class="d-flex min-vh-100 flex-column bg-2">
    <SiteHeader />
    <main class="d-flex flex-grow-1 flex-column gap-3 px-7 pb-7">
      <h1 class="h3 mb-0">Product</h1>
      <p class="fg-3 mb-0" style="max-width: 36rem">
        The header floats inset from the edges and stays at the top while the page scrolls.
      </p>
      <div class="rounded-7 bg-body" style="height: 16rem" />
      <div class="rounded-7 bg-body" style="height: 16rem" />
    </main>
  </div>
</template>
