<script setup lang="ts">
import { containerClass, type Breakpoint } from ".";

const props = withDefaults(
  defineProps<{
    /** `true` for full width at every size, or a breakpoint: full width until it, Bootstrap's container from it. */
    fluid?: boolean | Breakpoint;
    /** The element to render. */
    as?: string;
  }>(),
  { fluid: false, as: "div" },
);
</script>

<template>
  <component :is="props.as" data-slot="container" :class="containerClass(props.fluid)">
    <slot />
  </component>
</template>
