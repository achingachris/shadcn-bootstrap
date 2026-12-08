<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import type { NavOverflow as BootstrapNavOverflow } from "bootstrap";

// A row of nav links that never wraps: Bootstrap's NavOverflow measures the row (a ResizeObserver
// on its own width) and moves the links that don't fit into the "More" menu, as menu items.
// `moreLabel`: the toggle's text (or the `more` slot). `threshold`: links that always stay visible.
// `collapseBelow`: below this width (px, or a breakpoint name such as "md") every link moves.
const props = withDefaults(defineProps<{ moreLabel?: string; threshold?: number; collapseBelow?: number | string }>(), {
  moreLabel: "More",
});
const root = ref<HTMLElement>();
let instance: BootstrapNavOverflow | undefined;
let unmounted = false;

// Bootstrap's JS is ESM and reads `document`, so it loads on the client, after mount.
onMounted(async () => {
  const { NavOverflow } = await import("bootstrap");
  if (unmounted || !root.value) return;
  instance = NavOverflow.getOrCreateInstance(root.value);
});
onBeforeUnmount(() => {
  unmounted = true;
  instance?.dispose();
});
</script>

<template>
  <div
    ref="root"
    data-slot="nav-overflow"
    data-bs-toggle="nav-overflow"
    :data-bs-threshold="props.threshold"
    :data-bs-collapse-below="props.collapseBelow"
    class="nav-overflow"
  >
    <ul data-slot="nav-overflow-list" class="nav">
      <slot />
      <li data-slot="nav-overflow-more" class="nav-item nav-overflow-item">
        <button
          type="button"
          class="nav-link nav-overflow-toggle"
          data-bs-toggle="menu"
          data-bs-placement="bottom-end"
          aria-expanded="false"
        >
          <slot name="more">{{ props.moreLabel }}</slot>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </button>
        <div class="menu nav-overflow-menu"></div>
      </li>
    </ul>
  </div>
</template>
