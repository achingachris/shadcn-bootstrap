<script setup lang="ts">
import type { Component } from "vue";
import { responsive, type Gutter, type Responsive, type RowCols } from "./utils";

const props = withDefaults(
  defineProps<{
    /** Columns per row, whatever their own width: `:cols="3"` or `:cols="{ base: 1, md: 2 }"`. */
    cols?: Responsive<RowCols>;
    /** Space between columns, both ways, on Bootstrap's spacing scale. */
    gutter?: Responsive<Gutter>;
    /** Horizontal space between columns only. */
    gutterX?: Responsive<Gutter>;
    /** Vertical space between wrapped columns only. */
    gutterY?: Responsive<Gutter>;
    /** The element to render. */
    as?: string | Component;
  }>(),
  { as: "div" },
);
</script>

<template>
  <component
    :is="props.as"
    data-slot="row"
    :class="['row', responsive('row-cols', props.cols), responsive('g', props.gutter), responsive('gx', props.gutterX), responsive('gy', props.gutterY)]"
  >
    <slot />
  </component>
</template>
