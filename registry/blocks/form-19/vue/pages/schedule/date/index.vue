<script setup lang="ts">
import { ref } from "vue";

import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

function iso(date: Date) {
  return date.toISOString().slice(0, 10);
}

function addDays(days: number) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return iso(date);
}

const presets = [
  { id: "today", label: "Today", value: () => addDays(0) },
  { id: "tomorrow", label: "Tomorrow", value: () => addDays(1) },
  { id: "next-week", label: "In a week", value: () => addDays(7) },
  { id: "next-month", label: "In 30 days", value: () => addDays(30) },
];

const selected = ref(addDays(0));
const activePreset = ref("today");

function pick(preset: (typeof presets)[number]) {
  selected.value = preset.value();
  activePreset.value = preset.id;
}

// Typing in the field, as React's onChange on the input.
function onInput(event: Event) {
  selected.value = (event.target as HTMLInputElement).value;
  activePreset.value = "";
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Pick a date</h1>
      <p class="fg-3 mb-0">Presets fill the field; open the picker for any day.</p>
    </header>

    <div class="d-flex flex-wrap gap-2">
      <Button
        v-for="preset in presets"
        :key="preset.id"
        type="button"
        size="sm"
        :variant="activePreset === preset.id ? 'default' : 'outline'"
        @click="pick(preset)"
      >
        {{ preset.label }}
      </Button>
    </div>

    <Field>
      <FieldLabel for="due-date">Due date</FieldLabel>
      <!-- :key re-creates the input, so Bootstrap's datepicker starts again from the new date. -->
      <DatePicker
        id="due-date"
        :key="selected"
        :default-value="selected"
        :default-selected="[selected]"
        @input="onInput"
      />
    </Field>

    <p class="small fg-3 mb-0" role="status">
      Selected: <span class="fw-medium">{{ selected }}</span>
    </p>
  </main>
</template>
