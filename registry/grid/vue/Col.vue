<script setup lang="ts">
import type { Component } from "vue";
import { colClasses, responsive, type ColOffset, type ColSpan, type Responsive } from "./utils";

// Vue casts an absent Boolean prop to false, so every width defaults to undefined: unset is not `false`.
const props = withDefaults(
  defineProps<{
    /** Width at every size: 1 to 12 twelfths, or `"auto"`. Without it the columns share the row. */
    span?: ColSpan;
    /** Width from 576px. */
    sm?: ColSpan;
    /** Width from 768px. */
    md?: ColSpan;
    /** Width from 1024px. */
    lg?: ColSpan;
    /** Width from 1280px. */
    xl?: ColSpan;
    /** Width from 1536px (Bootstrap's 2xl). */
    xxl?: ColSpan;
    /** Columns to skip before this one: `:offset="2"` or `:offset="{ md: 3 }"`. Bootstrap only has prefixed `md:offset-0` and the like, so an unprefixed 0 adds no class. */
    offset?: Responsive<ColOffset>;
    /** The element to render. */
    as?: string | Component;
  }>(),
  { span: undefined, sm: undefined, md: undefined, lg: undefined, xl: undefined, xxl: undefined, as: "div" },
);
</script>

<template>
  <component
    :is="props.as"
    data-slot="col"
    :class="[colClasses(props.span, { sm: props.sm, md: props.md, lg: props.lg, xl: props.xl, xxl: props.xxl }), responsive('offset', props.offset).filter((c) => c !== 'offset-0')]"
  >
    <slot />
  </component>
</template>
