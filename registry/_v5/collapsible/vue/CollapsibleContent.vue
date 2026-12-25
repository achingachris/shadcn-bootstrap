<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { collapsibleKey } from "./utils";

const collapsible = inject(collapsibleKey, null);
const open = computed(() => collapsible?.open.value ?? false);
const content = ref<HTMLElement>();
// Bootstrap swaps the classes itself while it animates, so `.show` follows once it is done.
const shown = ref(open.value);

function settle(event: Event) {
  if (event.target === content.value) shown.value = event.type.startsWith("shown");
}
onMounted(() => {
  content.value?.addEventListener("shown.bs.collapse", settle);
  content.value?.addEventListener("hidden.bs.collapse", settle);
});

// Bootstrap's JS reads `document`, so it loads on the client. It ignores calls while it animates:
// when `shown` settles on the wrong side, this runs again.
watch([open, shown], async () => {
  if (open.value === shown.value) return;
  const { Collapse } = await import("bootstrap");
  if (!content.value || open.value === shown.value) return;
  Collapse.getOrCreateInstance(content.value, { toggle: false })[open.value ? "show" : "hide"]();
});

onBeforeUnmount(async () => {
  const el = content.value;
  const { Collapse } = await import("bootstrap");
  if (!el) return;
  const dispose = () => Collapse.getInstance(el)?.dispose();
  // Bootstrap still finishes an animation after the element is gone, and needs its instance for that.
  if (!el.classList.contains("collapsing")) return dispose();
  el.addEventListener("shown.bs.collapse", dispose);
  el.addEventListener("hidden.bs.collapse", dispose);
});
</script>

<template>
  <div
    :id="collapsible?.contentId"
    ref="content"
    data-slot="collapsible-content"
    :data-state="open ? 'open' : 'closed'"
    :class="['collapse', { show: shown }]"
  >
    <slot />
  </div>
</template>
