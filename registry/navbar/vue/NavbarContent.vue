<script setup lang="ts">
import { useNavbar } from "./utils";

// The links and anything else that moves into the drawer on small widths. `side`: the side the
// drawer opens from (logical, so "left" flips under dir="rtl"). `heading`: the drawer's title
// (or the `heading` slot), hidden once the navbar expands.
const props = withDefaults(defineProps<{ side?: "left" | "right"; heading?: string }>(), { side: "left", heading: "Menu" });
const { id } = useNavbar();
</script>

<template>
  <dialog
    :id="id"
    data-slot="navbar-content"
    :aria-labelledby="`${id}-title`"
    :class="['drawer navbar-content', props.side === 'right' ? 'drawer-end' : 'drawer-start']"
  >
    <div class="drawer-header">
      <h2 :id="`${id}-title`" class="drawer-title">
        <slot name="heading">{{ props.heading }}</slot>
      </h2>
    </div>
    <div class="drawer-body">
      <slot />
    </div>
    <button type="button" class="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
  </dialog>
</template>
