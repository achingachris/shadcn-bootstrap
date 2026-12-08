<script setup lang="ts">
const props = defineProps<{
  /**
   * Where the image sits flush with the card's edge: `top` or `bottom`, or `start` or `end` in a
   * horizontal card. Leave it unset for an image inside CardContent, or under a CardImageOverlay.
   */
  position?: "top" | "bottom" | "start" | "end";
  alt?: string;
}>();
</script>

<template>
  <img data-slot="card-image" :alt="props.alt ?? ''" :class="props.position ? `card-img-${props.position}` : 'card-img'" />
</template>
