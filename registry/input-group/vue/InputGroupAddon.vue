<script setup lang="ts">
// Where the addon sits, whatever its place in the markup: before or after the input, or on its own row above or below.
const props = withDefaults(defineProps<{ align?: "inline-start" | "inline-end" | "block-start" | "block-end" }>(), {
  align: "inline-start",
});
</script>

<template>
  <div
    data-slot="input-group-addon"
    :data-align="props.align"
    :class="['input-group-text', {
      'input-group-text-block-start': props.align === 'block-start',
      'input-group-text-block-end': props.align === 'block-end',
    }]"
  >
    <slot />
  </div>
</template>
