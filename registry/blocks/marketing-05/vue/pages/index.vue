<script setup lang="ts">
import { computed, ref } from "vue";

const quotes = [
  ["We stopped keeping the plan in three tools. The review happens where the work is.", "Amina Okonkwo", "Northwind"],
  ["The weekly note replaced a meeting. My team got the hour back.", "Jordan Kim", "Lumen"],
  ["I can see what shipped without asking.", "Mei Lin", "Harbor"],
  ["Setup took an afternoon. The first project was the one we were already late on.", "Samir Rahman", "Parcel"],
] as const;

const index = ref(0);
const quote = computed(() => quotes[index.value]);
</script>

<template>
  <section class="d-flex flex-column gap-5 px-7 py-11" style="max-width: 46rem">
    <blockquote
      class="mb-0"
      style="font-size: clamp(1.75rem, 4vw, 2.75rem); letter-spacing: -0.04em; line-height: 1.15; font-weight: 600"
    >
      {{ quote[0] }}
    </blockquote>
    <div class="d-flex flex-wrap gap-2" role="tablist" aria-label="Customers">
      <button
        v-for="(item, quoteIndex) in quotes"
        :key="item[1]"
        type="button"
        role="tab"
        :aria-selected="quoteIndex === index"
        class="btn btn-sm"
        :style="{
          cursor: 'pointer',
          background: quoteIndex === index ? 'var(--foreground)' : 'transparent',
          color: quoteIndex === index ? 'var(--background)' : 'var(--foreground)',
          border: '1px solid var(--border)',
        }"
        @click="index = quoteIndex"
      >
        {{ item[1] }}
      </button>
    </div>
    <p class="fg-3 mb-0">{{ quote[1] }}, {{ quote[2] }}. {{ index + 1 }} of {{ quotes.length }}</p>
  </section>
</template>
