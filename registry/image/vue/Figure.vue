<script setup lang="ts">
defineProps<{ class?: string }>();
</script>

<template>
  <figure data-slot="figure" :class="['figure', $props.class]">
    <slot />
  </figure>
</template>
