<script setup lang="ts">
import { computed, inject } from "vue";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/button";
import { carouselKey } from "./utils";

// Stops and restarts `autoplay` (WCAG 2.2.2). Place it inside <Carousel>.
const props = withDefaults(defineProps<{ variant?: ButtonVariant; size?: ButtonSize }>(), {
  variant: "outline",
  size: "icon-sm",
});
const carousel = inject(carouselKey, null);
const playing = computed(() => carousel?.playing.value ?? false);
const toggle = () => {
  if (carousel) carousel.playing.value = !carousel.playing.value;
};
</script>

<template>
  <Button
    data-slot="carousel-play-pause"
    type="button"
    :variant="props.variant"
    :size="props.size"
    :class="['carousel-play-pause', { paused: !playing }]"
    :aria-label="playing ? 'Pause slides' : 'Play slides'"
    @click="toggle"
  >
    <svg
      class="carousel-pause-icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <rect x="14" y="4" width="4" height="16" rx="1" />
      <rect x="6" y="4" width="4" height="16" rx="1" />
    </svg>
    <svg
      class="carousel-play-icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <polygon points="6 3 20 12 6 21 6 3" />
    </svg>
  </Button>
</template>
