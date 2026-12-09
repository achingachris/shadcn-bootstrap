<script setup lang="ts">
// The label comes first (screen readers read it before the value), then one Input, Textarea or
// NativeSelect. Inputs need a non-empty placeholder: the CSS floats the label with :placeholder-shown.
// always-float keeps the label floated and the placeholder visible, even when the field is empty.
const props = defineProps<{ alwaysFloat?: boolean }>();
</script>

<template>
  <div data-slot="floating-label" :class="['form-floating', { 'form-floating-always': props.alwaysFloat }]">
    <slot />
  </div>
</template>
