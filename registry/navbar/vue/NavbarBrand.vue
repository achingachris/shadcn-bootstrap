<script setup lang="ts">
import type { Component } from "vue";

/** `as` renders another element or component (e.g. RouterLink) with the brand's classes. */
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "a" });
</script>

<template>
  <component :is="props.as" data-slot="navbar-brand" class="navbar-brand">
    <slot />
  </component>
</template>
