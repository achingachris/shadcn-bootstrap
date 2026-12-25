<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

// The content shows while the pointer is over the card or focus is inside it (CSS). Escape hides
// it (data-dismissed) until the pointer comes back or focus moves in from outside. The key is
// heard on the document: a card opened by hover has no focus inside it to receive the event.
const props = defineProps<{
  /** ms before the card opens (default 700). */
  openDelay?: number;
  /** ms before the card closes (default 300). */
  closeDelay?: number;
}>();
const delays = computed(() => ({
  "--sb-hover-card-open-delay": props.openDelay === undefined ? undefined : `${props.openDelay}ms`,
  "--sb-hover-card-close-delay": props.closeDelay === undefined ? undefined : `${props.closeDelay}ms`,
}));

const dismissed = ref(false);
const root = ref<HTMLElement | null>(null);

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && root.value?.matches(":hover, :focus-within")) dismissed.value = true;
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));

function onFocusIn(event: FocusEvent) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) dismissed.value = false;
}
</script>

<template>
  <div
    ref="root"
    data-slot="hover-card"
    class="hover-card"
    :data-dismissed="dismissed || undefined"
    :style="delays"
    @pointerenter="dismissed = false"
    @focusin="onFocusIn"
  >
    <slot />
  </div>
</template>
