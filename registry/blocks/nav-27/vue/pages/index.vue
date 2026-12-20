<script setup lang="ts">
const links = ["Product", "Pricing", "Docs", "Blog", "Changelog", "Careers"];
</script>

<template>
  <div class="d-flex min-vh-100 flex-column">
    <a class="visually-hidden-focusable btn btn-solid theme-primary position-absolute top-0 start-0 m-3 z-3" href="#content">
      Skip to content
    </a>
    <header class="border-bottom">
      <nav class="d-flex flex-wrap gap-3 px-4 py-3" aria-label="Main">
        <a class="fw-medium text-decoration-none" href="#">Acme</a>
        <a v-for="link in links" :key="link" class="text-decoration-none" href="#">{{ link }}</a>
      </nav>
    </header>
    <main id="content" tabindex="-1" class="p-7">
      <h1 class="h3">Product</h1>
      <p class="fg-3 mb-0" style="max-width: 36rem">
        Press Tab once. The skip link is the first stop, and it moves focus to this heading's section, past the navigation.
      </p>
    </main>
  </div>
</template>
