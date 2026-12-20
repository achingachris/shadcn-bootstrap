<script setup lang="ts">
import { computed, type Component } from "vue";
import { listGroupVariants, type ListGroupOrientation, type ListGroupVariant } from "./utils";

// A <ul> of ListGroupItems (<li>), an <ol> when numbered. For links or buttons, use as="div" (or "nav").
const props = withDefaults(
  defineProps<{ variant?: ListGroupVariant; orientation?: ListGroupOrientation; numbered?: boolean; as?: string | Component }>(),
  { variant: "default", orientation: "vertical", numbered: false, as: undefined },
);
const tag = computed(() => props.as ?? (props.numbered ? "ol" : "ul"));
</script>

<template>
  <component
    :is="tag"
    data-slot="list-group"
    :class="listGroupVariants({ variant: props.variant, orientation: props.orientation, numbered: props.numbered })"
  >
    <slot />
  </component>
</template>
