<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, provide, ref, useId } from "vue";
import { sidebarKey } from "./utils";

// From md (768px) up the sidebar is a column that collapses (v-model:open); below md it is
// Bootstrap's responsive offcanvas, opened by SidebarTrigger's data-bs-toggle="offcanvas" button.
const props = withDefaults(defineProps<{ defaultOpen?: boolean }>(), { defaultOpen: true });
const open = defineModel<boolean | undefined>("open", { default: undefined });
if (open.value === undefined) open.value = props.defaultOpen;

const id = `sidebar-${(useId() ?? "").replace(/[^\w-]/g, "")}`;
const setOpen = (value: boolean) => {
  open.value = value;
};

const root = ref<HTMLElement>();
// Bootstrap's tooltips don't start on their own. One on the wrapper covers every menu button,
// without a fade: Bootstrap throws when a button goes away during one.
const tooltipButton = '.sidebar-menu-button[data-bs-toggle="tooltip"]';
let unmounted = false;
let disposeTooltips: (() => void) | undefined;
onMounted(async () => {
  const { Tooltip } = await import("bootstrap");
  const el = root.value;
  if (unmounted || !el) return;
  const tooltip = new Tooltip(el, { selector: tooltipButton, animation: false });
  disposeTooltips = () => {
    for (const button of el.querySelectorAll(tooltipButton)) Tooltip.getInstance(button)?.dispose();
    tooltip.dispose();
  };
});
onBeforeUnmount(() => {
  unmounted = true;
  disposeTooltips?.();
});

provide(sidebarKey, {
  id,
  state: computed(() => (open.value === false ? "collapsed" : "expanded")),
  open,
  setOpen,
  toggleSidebar: () => setOpen(open.value === false),
});
</script>

<template>
  <div ref="root" data-slot="sidebar-wrapper" class="sidebar-wrapper">
    <slot />
  </div>
</template>
