<script setup lang="ts">
import { provide, toRef, useId } from "vue";
import { sheetKey } from "./utils";

// Renders no element. Bootstrap's Offcanvas plugin opens and closes the content; pass `id` to
// open it from script: bootstrap.Offcanvas.getOrCreateInstance("#id").show().
const props = defineProps<{ id?: string }>();
const generated = `sheet-${useId()}`;
provide(sheetKey, { id: toRef(() => props.id ?? generated) });
</script>

<template>
  <slot />
</template>
