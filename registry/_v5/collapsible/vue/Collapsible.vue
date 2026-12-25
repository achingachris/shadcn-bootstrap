<script setup lang="ts">
import { onBeforeUnmount, onMounted, provide, ref, toRef, useId } from "vue";
import { collapsibleKey } from "./utils";

// Bootstrap's Collapse plugin opens and closes the content (data-bs-toggle="collapse" on the trigger).
// A click changes v-model:open first; CollapsibleContent then plays the change.
const props = defineProps<{ defaultOpen?: boolean; disabled?: boolean }>();
// `default: undefined` keeps an absent v-model undefined (Vue casts absent Boolean props to false).
const open = defineModel<boolean | undefined>("open", { default: undefined });
if (open.value === undefined) open.value = props.defaultOpen ?? false;
const contentId = useId();
const root = ref<HTMLElement>();

function onShowHide(event: Event) {
  // Nested collapsibles bubble their events through this one; only follow our own content.
  if ((event.target as HTMLElement).id !== contentId) return;
  const next = event.type.startsWith("show");
  // Already what `open` says: this is CollapsibleContent playing it.
  if (next === (open.value ?? false)) return;
  event.preventDefault();
  open.value = next;
}
onMounted(() => {
  root.value?.addEventListener("show.bs.collapse", onShowHide);
  root.value?.addEventListener("hide.bs.collapse", onShowHide);
});
onBeforeUnmount(() => {
  root.value?.removeEventListener("show.bs.collapse", onShowHide);
  root.value?.removeEventListener("hide.bs.collapse", onShowHide);
});

provide(collapsibleKey, {
  contentId,
  open: toRef(() => open.value ?? false),
  disabled: toRef(() => props.disabled),
});
</script>

<template>
  <div ref="root" data-slot="collapsible" :data-state="open ? 'open' : 'closed'" class="collapsible">
    <slot />
  </div>
</template>
