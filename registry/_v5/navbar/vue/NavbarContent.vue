<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { connectDialog } from "@/components/ui/dialog/dialog-behavior";
import { useNavbar } from "./utils";

// The links and anything else that moves into the drawer on small widths. `side`: the side the
// drawer opens from (logical, so "left" flips under dir="rtl"). `heading`: the drawer's title
// (or the `heading` slot), hidden once the navbar expands.
const props = withDefaults(defineProps<{ side?: "left" | "right"; heading?: string }>(), { side: "left", heading: "Menu" });
const { id } = useNavbar();
const root = ref<HTMLElement>();
let disconnect: (() => void) | undefined;
onMounted(() => {
  if (root.value) disconnect = connectDialog(root.value);
});
onUnmounted(() => disconnect?.());
</script>

<template>
  <div
    :id="id"
    ref="root"
    data-slot="navbar-content"
    tabindex="-1"
    :aria-labelledby="`${id}-title`"
    :class="['offcanvas navbar-content', props.side === 'right' ? 'offcanvas-end' : 'offcanvas-start']"
  >
    <div class="offcanvas-header">
      <h2 :id="`${id}-title`" class="offcanvas-title">
        <slot name="heading">{{ props.heading }}</slot>
      </h2>
      <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
    </div>
    <div class="offcanvas-body">
      <slot />
    </div>
  </div>
</template>
