<script setup lang="ts">
import { computed, ref } from "vue";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

const hours = Array.from({ length: 18 }, (_, index) => 8 + Math.floor(index / 2));
const minutes = Array.from({ length: 18 }, (_, index) => (index % 2 === 0 ? 0 : 30));

function format(hour: number, minute: number, twelve: boolean) {
  if (!twelve) return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  const suffix = hour >= 12 ? "PM" : "AM";
  const h = hour % 12 || 12;
  return `${h}:${String(minute).padStart(2, "0")} ${suffix}`;
}

const twelve = ref(true);
const selected = ref("10:00");

const slots = computed(() =>
  hours.map((hour, index) => {
    const minute = minutes[index];
    const value = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
    return { value, label: format(hour, minute, twelve.value) };
  }),
);
const selectedLabel = computed(() => slots.value.find((s) => s.value === selected.value)?.label);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Meeting time</h1>
        <p class="fg-3 mb-0">Pick a half-hour slot.</p>
      </div>
      <Field orientation="horizontal" class="align-items-center gap-2 mb-0">
        <FieldLabel for="hour-format" class="mb-0 small">24h</FieldLabel>
        <Switch id="hour-format" :model-value="!twelve" @update:model-value="(checked) => (twelve = !checked)" />
      </Field>
    </header>

    <div
      class="d-grid gap-2"
      style="grid-template-columns: repeat(3, minmax(0, 1fr))"
      role="listbox"
      aria-label="Available times"
    >
      <Button
        v-for="slot in slots"
        :key="slot.value"
        type="button"
        size="sm"
        :variant="selected === slot.value ? 'default' : 'outline'"
        role="option"
        :aria-selected="selected === slot.value"
        @click="selected = slot.value"
      >
        {{ slot.label }}
      </Button>
    </div>

    <p class="small mb-0" role="status">
      Selected: <span class="fw-medium">{{ selectedLabel }}</span>
    </p>
  </main>
</template>
