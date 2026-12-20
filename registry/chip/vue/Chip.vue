<script setup lang="ts">
import { computed, type Component } from "vue";
import { chipVariants, type ChipVariant } from "./utils";

// A static chip is a <span> (`as` renders another element or component, e.g. "a" or RouterLink).
// v-model:pressed or default-pressed makes it a toggle <button> (a filter chip).
// Put a ChipRemove inside a static chip to make it removable.
// `disabled`: a <button> chip gets the disabled attribute; any other gets aria-disabled="true".
const props = withDefaults(
  defineProps<{ variant?: ChipVariant; as?: string | Component; defaultPressed?: boolean; disabled?: boolean }>(),
  { variant: "default", as: "span", defaultPressed: undefined, disabled: false },
);
// `default: undefined` keeps an absent v-model undefined (Vue casts absent Boolean props to false).
const pressed = defineModel<boolean | undefined>("pressed", { default: undefined });
if (pressed.value === undefined && props.defaultPressed !== undefined) pressed.value = props.defaultPressed;
const selectable = computed(() => pressed.value !== undefined);
const isButton = computed(() => props.as === "button");
</script>

<template>
  <button
    v-if="selectable"
    type="button"
    data-slot="chip"
    :aria-pressed="pressed"
    :disabled="props.disabled || undefined"
    :class="chipVariants({ variant: props.variant })"
    @click="pressed = !pressed"
  >
    <slot />
  </button>
  <component
    :is="props.as"
    v-else
    data-slot="chip"
    :disabled="isButton && props.disabled ? true : undefined"
    :aria-disabled="!isButton && props.disabled ? 'true' : undefined"
    :class="chipVariants({ variant: props.variant })"
  >
    <slot />
  </component>
</template>
