<script setup lang="ts">
import { computed, useAttrs, type Component } from "vue";
import { imageVariants } from "./utils";

// `as` swaps the element (Nuxt Img, etc.). Next.js uses React's asChild instead.
const props = withDefaults(
  defineProps<{
    fluid?: boolean;
    thumbnail?: boolean;
    class?: string;
    as?: string | Component;
  }>(),
  { fluid: false, thumbnail: false, as: "img" },
);

const attrs = useAttrs();
const classes = computed(() =>
  imageVariants({ fluid: props.fluid, thumbnail: props.thumbnail, className: props.class }),
);
</script>

<template>
  <component :is="props.as" data-slot="image" :class="classes" v-bind="attrs" />
</template>
