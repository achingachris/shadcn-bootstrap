<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { connectDialog } from "@/components/ui/dialog/dialog-behavior";
import { useSidebar } from "./utils";

const props = withDefaults(
  defineProps<{
    side?: "left" | "right";
    variant?: "sidebar" | "floating" | "inset";
    collapsible?: "offcanvas" | "icon" | "none";
  }>(),
  { side: "left", variant: "sidebar", collapsible: "offcanvas" },
);
const { id, state } = useSidebar();
const root = ref<HTMLElement>();
let disconnect: (() => void) | undefined;
onMounted(() => {
  if (root.value) disconnect = connectDialog(root.value);
});
onUnmounted(() => disconnect?.());
</script>

<template>
  <div
    v-if="props.collapsible === 'none'"
    data-slot="sidebar"
    data-state="expanded"
    data-collapsible="none"
    :data-variant="props.variant"
    :data-side="props.side"
    class="sidebar"
  >
    <div data-slot="sidebar-inner" class="sidebar-inner">
      <slot />
    </div>
  </div>
  <div
    v-else
    :id="id"
    ref="root"
    data-slot="sidebar"
    tabindex="-1"
    aria-label="Sidebar"
    :data-state="state"
    :data-collapsible="props.collapsible"
    :data-variant="props.variant"
    :data-side="props.side"
    :class="['sidebar offcanvas-md', props.side === 'right' ? 'offcanvas-end' : 'offcanvas-start']"
  >
    <div data-slot="sidebar-inner" class="sidebar-inner">
      <slot />
    </div>
  </div>
</template>
