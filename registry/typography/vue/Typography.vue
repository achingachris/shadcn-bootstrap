<script setup lang="ts">
import type { Component } from "vue";
// A .prose container: plain h1 to h4, p, a, blockquote, lists, tables and inline code inside it get
// shadcn's typography. as="article" renders another element.
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "div" });
</script>

<template>
  <component :is="props.as" data-slot="typography" class="prose"><slot /></component>
</template>
