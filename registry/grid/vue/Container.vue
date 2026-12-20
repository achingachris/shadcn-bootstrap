<script setup lang="ts">
import type { Component } from "vue";
import { containerClass, type Breakpoint } from "./utils";

const props = withDefaults(
  defineProps<{
    /** `true` for full width at every size, or a breakpoint: full width until it, Bootstrap's container from it. */
    fluid?: boolean | Breakpoint;
    /** The element to render. */
    as?: string | Component;
  }>(),
  { fluid: false, as: "div" },
);
</script>

<template>
  <component :is="props.as" data-slot="container" :class="containerClass(props.fluid)">
    <slot />
  </component>
</template>
