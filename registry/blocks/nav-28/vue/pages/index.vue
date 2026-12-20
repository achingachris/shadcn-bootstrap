<script setup lang="ts">
import { Scrollspy, ScrollspyLink, ScrollspyTitle } from "@/components/ui/scrollspy";

const sections = [
  { id: "overview", title: "Overview", depth: 1 as const, body: "What the guide covers, and who it is for." },
  { id: "install", title: "Install", depth: 1 as const, body: "Add the package, then the stylesheet, then Bootstrap's JavaScript on the client." },
  { id: "tokens", title: "Tokens", depth: 2 as const, body: "Colors, radius, and type come from one theme file." },
  { id: "components", title: "Components", depth: 1 as const, body: "Each component is markup you own. The CSS is shared." },
  { id: "blocks", title: "Blocks", depth: 1 as const, body: "Page layouts built from those components. Copy one and change it." },
];
</script>

<template>
  <div class="d-flex">
    <article class="flex-grow-1 px-7 py-6" style="max-width: 42rem">
      <h1 class="h3 mb-4">Getting started</h1>
      <section v-for="section in sections" :id="section.id" :key="section.id" :class="$style.section">
        <h2 :class="section.depth === 2 ? 'h5' : 'h4'">{{ section.title }}</h2>
        <p class="fg-3" style="max-width: 36rem">{{ section.body }}</p>
      </section>
    </article>
    <aside class="d-none lg:d-block position-sticky top-0 align-self-start p-6" style="width: 16rem">
      <Scrollspy aria-label="On this page" smooth-scroll top-margin="24px">
        <ScrollspyTitle>On this page</ScrollspyTitle>
        <ScrollspyLink v-for="section in sections" :key="section.id" :href="`#${section.id}`" :depth="section.depth">
          {{ section.title }}
        </ScrollspyLink>
      </Scrollspy>
    </aside>
  </div>
</template>

<style module>
@layer custom {
  .section {
    min-height: 70vh;
    scroll-margin-top: 1.5rem;
  }
}
</style>
