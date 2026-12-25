<script setup lang="ts">
import { inject } from "vue";
import { tabsKey } from "./utils";

const props = withDefaults(defineProps<{ variant?: "default" | "line" }>(), { variant: "default" });
const tabs = inject(tabsKey, null);
</script>

<template>
  <div
    data-slot="tabs-list"
    :data-variant="props.variant"
    role="tablist"
    :aria-orientation="tabs?.orientation.value"
    :class="['nav tabs-list', { 'tabs-list-line': props.variant === 'line' }]"
  >
    <slot />
  </div>
</template>
