<script setup lang="ts">
import { Code, Layers, Monitor, Shield, Sparkles, Zap } from "@lucide/vue";

const features = [
  { icon: Sparkles, title: "Shared drafts", body: "A project starts as a note. Anyone on the team can pick it up." },
  { icon: Zap, title: "A faster review", body: "Comments sit on the work, so the thread does not leave the page." },
  { icon: Shield, title: "Private by default", body: "A project is visible to the team that owns it, and no one else." },
  { icon: Layers, title: "One workspace", body: "Notes, files, and the decision live in the same place." },
  { icon: Code, title: "An API", body: "Read a project from the tools you already run." },
  { icon: Monitor, title: "Every screen", body: "The board, the note, and the review use one layout." },
];
</script>

<template>
  <section class="px-7 py-11">
    <div class="d-flex flex-column lg:flex-row justify-content-between gap-4 mb-5">
      <h2 class="mb-0" style="max-width: 16rem; letter-spacing: -0.03em">On the first day</h2>
      <p class="fg-3 mb-0" style="max-width: 22rem">
        Six things you can use before lunch. Nothing here is a setting you have to find.
      </p>
    </div>
    <div class="d-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="(feature, index) in features"
        :key="feature.title"
        class="d-flex flex-column gap-3 border-top py-4 pe-4"
      >
        <div class="d-flex align-items-center justify-content-between">
          <component :is="feature.icon" :size="18" aria-hidden="true" />
          <span class="fg-3 small" style="font-variant-numeric: tabular-nums">0{{ index + 1 }}</span>
        </div>
        <h3 class="h5 mb-0">{{ feature.title }}</h3>
        <p class="fg-3 mb-0">{{ feature.body }}</p>
      </article>
    </div>
  </section>
</template>
