<script setup lang="ts">
import { computed, ref } from "vue";
import { Star } from "@lucide/vue";

import { Field, FieldLabel } from "@/components/ui/field";

const labels: Record<number, string> = {
  0: "Not rated",
  0.5: "Poor",
  1: "Poor",
  1.5: "Fair",
  2: "Fair",
  2.5: "Good",
  3: "Good",
  3.5: "Very good",
  4: "Very good",
  4.5: "Excellent",
  5: "Excellent",
};

const rating = ref(3.5);
const hover = ref<number | null>(null);
const shown = computed(() => hover.value ?? rating.value);

const fill = (star: number) => Math.max(0, Math.min(1, shown.value - (star - 1)));

function onKeydown(event: KeyboardEvent) {
  if (event.key === "ArrowRight" || event.key === "ArrowUp") {
    event.preventDefault();
    rating.value = Math.min(5, rating.value + 0.5);
  }
  if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
    event.preventDefault();
    rating.value = Math.max(0, rating.value - 0.5);
  }
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Rate this release</h1>
      <p class="fg-3 mb-0">Half stars supported. Labels update with the value.</p>
    </header>

    <Field>
      <FieldLabel id="rating-label">Your rating</FieldLabel>
      <div
        :class="$style.stars"
        role="slider"
        aria-valuemin="0"
        aria-valuemax="5"
        :aria-valuenow="rating"
        aria-labelledby="rating-label"
        tabindex="0"
        @keydown="onKeydown"
        @mouseleave="hover = null"
      >
        <span v-for="star in [1, 2, 3, 4, 5]" :key="star" :class="$style.starButton" aria-hidden="true">
          <Star />
          <span :class="$style.fill" :style="{ width: `${fill(star) * 100}%` }">
            <Star fill="currentColor" />
          </span>
          <button
            type="button"
            :class="$style.halfHit"
            :aria-label="`${star - 0.5} stars`"
            @mouseenter="hover = star - 0.5"
            @focus="hover = star - 0.5"
            @click="rating = star - 0.5"
          />
          <button
            type="button"
            :class="$style.fullHit"
            :aria-label="`${star} stars`"
            @mouseenter="hover = star"
            @focus="hover = star"
            @click="rating = star"
          />
        </span>
      </div>
      <p class="mb-0 mt-2 fw-medium" aria-live="polite">
        {{ shown.toFixed(1) }} · {{ labels[shown] ?? "Custom" }}
      </p>
    </Field>
  </main>
</template>

<style module>
@layer custom {
  .stars {
    display: inline-flex;
    gap: 0.15rem;
  }

  .starButton {
    position: relative;
    width: 1.75rem;
    height: 1.75rem;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--border);
    cursor: pointer;
  }

  .starButton svg {
    width: 1.75rem;
    height: 1.75rem;
  }

  .fill {
    position: absolute;
    inset: 0;
    overflow: hidden;
    color: var(--foreground);
    pointer-events: none;
  }

  .halfHit,
  .fullHit {
    position: absolute;
    inset-block: 0;
    width: 50%;
    border: 0;
    padding: 0;
    background: transparent;
    cursor: pointer;
  }

  .halfHit {
    inset-inline-start: 0;
  }

  .fullHit {
    inset-inline-end: 0;
  }
}
</style>
