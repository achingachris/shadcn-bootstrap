<script setup lang="ts">
import { ref, useTemplateRef, watch, type ComponentPublicInstance } from "vue";

import { Button } from "@/components/ui/button";
import { DatePickerTrigger } from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

type Range = { id: string; label: string; from: string; to: string };

function iso(date: Date) {
  return date.toISOString().slice(0, 10);
}

function startOfWeek(date: Date) {
  const next = new Date(date);
  const day = next.getDay();
  next.setDate(next.getDate() - day);
  next.setHours(12, 0, 0, 0);
  return next;
}

function ranges(): Range[] {
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const weekStart = startOfWeek(today);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1, 12);
  const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0, 12);
  const last7 = new Date(today);
  last7.setDate(today.getDate() - 6);
  return [
    { id: "7d", label: "Last 7 days", from: iso(last7), to: iso(today) },
    { id: "week", label: "This week", from: iso(weekStart), to: iso(weekEnd) },
    { id: "month", label: "This month", from: iso(monthStart), to: iso(monthEnd) },
  ];
}

const quick = ranges();
const range = ref<Range>(quick[0]);
const active = ref(quick[0].id);

function choose(item: Range) {
  range.value = item;
  active.value = item.id;
}

// A range picked in the popup becomes a custom range. The trigger is re-created when the range
// changes (its :key), so the listener follows the current element.
const trigger = useTemplateRef<ComponentPublicInstance>("trigger");
const onChange = (event: Event) => {
  const dates = (event as Event & { dates?: string[] }).dates;
  if (dates && dates.length >= 2) {
    range.value = { id: "custom", label: "Custom", from: dates[0], to: dates[dates.length - 1] };
    active.value = "custom";
  }
};
watch(
  () => trigger.value?.$el as HTMLElement | undefined,
  (el, _previous, onCleanup) => {
    if (!el) return;
    el.addEventListener("change.bs.datepicker", onChange);
    onCleanup(() => el.removeEventListener("change.bs.datepicker", onChange));
  },
  { immediate: true, flush: "post" },
);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Report range</h1>
      <p class="fg-3 mb-0">Two months in the popup, plus quick ranges.</p>
    </header>

    <div class="d-flex flex-wrap gap-2">
      <Button
        v-for="item in quick"
        :key="item.id"
        type="button"
        size="sm"
        :variant="active === item.id ? 'default' : 'outline'"
        @click="choose(item)"
      >
        {{ item.label }}
      </Button>
    </div>

    <Field>
      <FieldLabel id="range-label">Date range</FieldLabel>
      <!-- Labeled by the label and its own text, so it reads "Date range" and then the dates. -->
      <DatePickerTrigger
        id="range-trigger"
        aria-labelledby="range-label range-trigger"
        :key="`${range.from}-${range.to}`"
        ref="trigger"
        mode="range"
        :number-of-months="2"
        :default-selected="[range.from, range.to]"
        placeholder="Pick a range"
        class="w-100 justify-content-start"
      />
    </Field>

    <p class="small fg-3 mb-0" role="status">{{ range.from }} to {{ range.to }}</p>
  </main>
</template>
