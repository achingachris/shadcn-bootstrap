<script setup lang="ts">
// A link to a section: href="#section-id". `depth` 2 and 3 indent it (nested headings).
const props = withDefaults(defineProps<{ href?: string; depth?: 1 | 2 | 3 }>(), { depth: 1 });
</script>

<template>
  <a :href="props.href" data-slot="scrollspy-link" :data-depth="props.depth > 1 ? props.depth : undefined" class="nav-link scrollspy-link">
    <slot />
  </a>
</template>
