<script setup lang="ts">
import type { Component } from "vue";
import { badgeVariants, type BadgeVariant } from "./utils";

const props = withDefaults(defineProps<{ variant?: BadgeVariant; as?: string | Component }>(), { variant: "default", as: "span" });
</script>

<template>
  <component :is="props.as" data-slot="badge" :class="badgeVariants({ variant: props.variant })">
    <slot />
  </component>
</template>
