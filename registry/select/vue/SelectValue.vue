<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref, watch, type VNode } from "vue";
import { selectKey } from "./utils";

// Bootstrap rewrites this element's text on selection, so it renders plain text (v-text). Text in
// the default slot replaces the selected item's label, as children do in React.
const props = defineProps<{ placeholder?: string }>();
const slots = defineSlots<{ default?: () => VNode[] }>();
const select = inject(selectKey, null);
const label = computed(() => select?.label.value);

function textOf(nodes: VNode[] | undefined): string {
  return (nodes ?? [])
    .map((n) => (typeof n.children === "string" ? n.children : Array.isArray(n.children) ? textOf(n.children as VNode[]) : ""))
    .join("");
}
// Read at render time, so it follows the parent's slot content.
let override: string | undefined;
const text = () => {
  override = textOf(slots.default?.()).trim() || undefined;
  return override ?? label.value;
};

// Bootstrap writes the selected item's text into this element on init and on every selection:
// put the slot's text back.
let observer: MutationObserver | undefined;
function keepOverride() {
  const node = el.value;
  if (!node || override === undefined) return;
  if (node.textContent !== override) node.textContent = override;
  if (node.classList.contains("combobox-placeholder")) node.classList.remove("combobox-placeholder");
}
onMounted(() => {
  if (!el.value) return;
  observer = new MutationObserver(keepOverride);
  observer.observe(el.value, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ["class"] });
});
onBeforeUnmount(() => observer?.disconnect());
const el = ref<HTMLSpanElement>();

// Bootstrap reads data-bs-* values through decodeURIComponent and JSON.parse, so "10" would arrive
// as a number (which it rejects as a placeholder). An encoded JSON string always reads back as text.
const asBootstrapString = (text: string) => JSON.stringify(encodeURIComponent(text));

// With no option selected, Bootstrap writes its own placeholder option into this element: give it
// this one, or it empties the trigger.
function syncPlaceholder() {
  const trigger = el.value?.closest("[data-slot=select-trigger]");
  if (props.placeholder) trigger?.setAttribute("data-bs-placeholder", asBootstrapString(props.placeholder));
  else trigger?.removeAttribute("data-bs-placeholder");
}
onMounted(syncPlaceholder);
watch(() => props.placeholder, syncPlaceholder);
</script>

<template>
  <span
    ref="el"
    data-slot="select-value"
    :class="['combobox-value', { 'combobox-placeholder': !text() }]"
    v-text="text() ?? props.placeholder"
  />
</template>
