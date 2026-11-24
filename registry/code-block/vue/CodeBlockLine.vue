<script setup lang="ts">
import type { CodeBlockLineVariant } from ".";

const props = withDefaults(defineProps<{ variant?: CodeBlockLineVariant }>(), { variant: "default" });
</script>

<template>
  <span
    data-slot="code-block-line"
    :data-variant="props.variant"
    :class="['code-block-line', props.variant !== 'default' && `code-block-line-${props.variant}`]"
  ><slot /></span>
</template>
