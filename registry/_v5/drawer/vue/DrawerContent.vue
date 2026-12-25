<script setup lang="ts">
import { computed, inject } from "vue";
import { DialogPortal } from "@/components/ui/dialog";
import { drawerKey, drawerPlacements } from "./utils";

const drawer = inject(drawerKey, null);
const direction = computed(() => drawer?.direction.value ?? "bottom");
</script>

<template>
  <DialogPortal
    :id="drawer?.id.value"
    data-slot="drawer-content"
    :data-direction="direction"
    :class="['offcanvas', drawerPlacements[direction]]"
    :aria-labelledby="drawer ? `${drawer.id.value}-title` : undefined"
    :aria-describedby="drawer ? `${drawer.id.value}-description` : undefined"
  >
    <div class="drawer-handle" aria-hidden="true" />
    <slot />
  </DialogPortal>
</template>
