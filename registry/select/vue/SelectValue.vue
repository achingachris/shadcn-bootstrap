<script setup lang="ts">
import { computed, inject, onMounted, ref, watch } from "vue";
import { selectKey } from ".";

// Bootstrap rewrites this element's text on selection, so it renders plain text (v-text).
const props = defineProps<{ placeholder?: string }>();
const select = inject(selectKey, null);
const label = computed(() => select?.label.value);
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
    :class="['combobox-value', { 'combobox-placeholder': !label }]"
    v-text="label ?? props.placeholder"
  />
</template>
