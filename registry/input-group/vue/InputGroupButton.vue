<script setup lang="ts">
// A compact button for an addon: ghost by default, sized by data-size.
import { Button, type ButtonVariant } from "@/components/ui/button";

const props = withDefaults(defineProps<{ variant?: ButtonVariant; size?: "xs" | "sm" | "icon-xs" | "icon-sm" }>(), {
  variant: "ghost",
  size: "xs",
});
</script>

<template>
  <Button type="button" :variant="props.variant" :data-size="props.size" :class="{ 'btn-icon': props.size.startsWith('icon') }">
    <slot />
  </Button>
</template>
