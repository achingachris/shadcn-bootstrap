<script setup lang="ts">
import SiteHeader from "@/components/SiteHeader.vue";

const sections = [
  { id: "overview", title: "Overview", body: "The bar stays at the top and blurs what scrolls underneath it." },
  { id: "pricing", title: "Pricing", body: "Scroll this page. The links, the brand, and the actions stay put." },
  { id: "docs", title: "Docs", body: "Sticky is a prop on the navbar. The page does not listen for scroll." },
  { id: "blog", title: "Blog", body: "On a narrow navbar the links still move into a drawer." },
];
</script>

<template>
  <div class="d-flex min-vh-100 flex-column">
    <SiteHeader />
    <main>
      <section
        v-for="section in sections"
        :id="section.id"
        :key="section.id"
        class="d-flex flex-column gap-3 p-7"
        style="min-height: 70vh"
      >
        <h1 class="h3 mb-0">{{ section.title }}</h1>
        <p class="fg-3 mb-0" style="max-width: 36rem">{{ section.body }}</p>
        <div class="bg-1 rounded-7 flex-grow-1" />
      </section>
    </main>
  </div>
</template>
