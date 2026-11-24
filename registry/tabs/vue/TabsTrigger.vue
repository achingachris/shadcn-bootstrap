<script setup lang="ts">
import { computed, inject } from "vue";
import { idPart, tabsKey } from ".";

const props = defineProps<{ value: string; disabled?: boolean }>();
const tabs = inject(tabsKey, null);
const base = computed(() => `${tabs?.baseId ?? "tabs"}-${idPart(props.value)}`);
const active = computed(() => tabs?.model.value === props.value);
</script>

<template>
  <button
    type="button"
    data-slot="tabs-trigger"
    :data-value="props.value"
    :id="`${base}-trigger`"
    data-bs-toggle="tab"
    :data-bs-target="`#${base}-content`"
    role="tab"
    :aria-controls="`${base}-content`"
    :aria-selected="active"
    :tabindex="active ? undefined : -1"
    :disabled="props.disabled"
    :class="['nav-link', { active }]"
  >
    <slot />
  </button>
</template>
