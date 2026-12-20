<script setup lang="ts">
import SiteHeader from "@/components/SiteHeader.vue";
</script>

<template>
  <div class="d-flex min-vh-100 flex-column">
    <SiteHeader />
    <main class="d-flex flex-grow-1 flex-column gap-3 p-7">
      <h1 class="h3 mb-0">Docs</h1>
      <p class="fg-3 mb-0" style="max-width: 36rem">
        Product and Solutions open a panel of links. On a narrow navbar those triggers move into the drawer.
      </p>
      <div class="bg-1 rounded-7" style="height: 12rem" />
    </main>
  </div>
</template>
