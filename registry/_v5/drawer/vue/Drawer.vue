<script setup lang="ts">
import { provide, toRef, useId } from "vue";
import { drawerKey, type DrawerDirection } from "./utils";

// Renders no element. Bootstrap's Offcanvas plugin opens and closes the content; pass `id` to
// open it from script: bootstrap.Offcanvas.getOrCreateInstance("#id").show().
const props = withDefaults(defineProps<{ id?: string; direction?: DrawerDirection }>(), { direction: "bottom" });
const generated = `drawer-${useId()}`;
provide(drawerKey, { id: toRef(() => props.id ?? generated), direction: toRef(() => props.direction) });
</script>

<template>
  <slot />
</template>
