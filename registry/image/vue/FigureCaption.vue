<script setup lang="ts">
defineProps<{ class?: string }>();
</script>

<template>
  <figcaption data-slot="figure-caption" :class="['figure-caption', $props.class]">
    <slot />
  </figcaption>
</template>
