<script setup lang="ts">
defineProps<{ class?: string }>();
</script>

<template>
  <picture data-slot="picture" :class="$props.class">
    <slot />
  </picture>
</template>
