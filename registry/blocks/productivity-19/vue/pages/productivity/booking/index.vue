<script setup lang="ts">
import { computed, ref } from "vue";
import { Check, ChevronLeft, ChevronRight } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

const days = [
  { id: "d1", label: "Mon 9", available: ["09:00", "09:30", "11:00", "14:00"] },
  { id: "d2", label: "Tue 10", available: ["10:00", "10:30", "15:00"] },
  { id: "d3", label: "Wed 11", available: ["09:00", "13:00", "13:30", "16:00"] },
  { id: "d4", label: "Thu 12", available: ["11:00", "11:30"] },
  { id: "d5", label: "Fri 13", available: ["09:30", "10:00", "14:30", "15:00"] },
];

const dayId = ref(days[0].id);
const slot = ref<string | null>(null);
const name = ref("");
const email = ref("");
const confirmed = ref(false);

const day = computed(() => days.find((item) => item.id === dayId.value) ?? days[0]);
const dayIndex = computed(() => days.findIndex((item) => item.id === dayId.value));

function pickDay(id: string) {
  dayId.value = id;
  slot.value = null;
}

function confirm() {
  if (!slot.value || !name.value.trim() || !email.value.trim()) return;
  confirmed.value = true;
}

function bookAnother() {
  confirmed.value = false;
  slot.value = null;
}
</script>

<template>
  <main
    v-if="confirmed && slot"
    class="p-4 md:p-7 mx-auto d-flex flex-column gap-4"
    style="max-width: 32rem"
  >
    <div
      class="p-5 d-flex flex-column gap-3 text-center"
      style="background: var(--foreground); color: var(--background); border-radius: var(--radius)"
    >
      <div
        class="mx-auto d-flex align-items-center justify-content-center border rounded-circle"
        style="width: 2.5rem; height: 2.5rem; border-color: currentColor"
      >
        <Check :size="16" aria-hidden="true" />
      </div>
      <h1 class="h3 mb-0" style="letter-spacing: -0.04em; color: inherit">Booking confirmed</h1>
      <p class="small mb-0" style="color: inherit; opacity: 0.85">
        {{ name }}, you are set for {{ day.label }} at {{ slot }}. A calendar invite will go to {{ email }}.
      </p>
      <Button
        type="button"
        size="sm"
        class="align-self-center"
        style="--bs-btn-color: var(--foreground); --bs-btn-bg: var(--background); --bs-btn-border-color: var(--background); --bs-btn-hover-color: var(--foreground); --bs-btn-hover-bg: color-mix(in oklab, var(--background) 90%, transparent); --bs-btn-hover-border-color: var(--background)"
        @click="bookAnother"
      >
        Book another time
      </Button>
    </div>
  </main>

  <main v-else class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 64rem">
    <header>
      <p class="fg-3 small mb-1">Design systems · 30 min</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Book a call</h1>
    </header>

    <Row class="g-4">
      <Col :lg="5" class="d-flex flex-column gap-3">
        <div class="d-flex align-items-center justify-content-between">
          <h2 class="h6 mb-0">March 2026</h2>
          <div class="d-flex gap-1">
            <Button
              type="button"
              size="icon-sm"
              variant="outline"
              :disabled="dayIndex === 0"
              aria-label="Previous day"
              @click="pickDay(days[dayIndex - 1].id)"
            >
              <ChevronLeft :size="14" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              size="icon-sm"
              variant="outline"
              :disabled="dayIndex === days.length - 1"
              aria-label="Next day"
              @click="pickDay(days[dayIndex + 1].id)"
            >
              <ChevronRight :size="14" aria-hidden="true" />
            </Button>
          </div>
        </div>
        <div class="d-grid gap-2" style="grid-template-columns: repeat(5, minmax(0, 1fr))">
          <button
            v-for="item in days"
            :key="item.id"
            type="button"
            :class="['border p-2 text-center small', item.id === day.id ? 'bg-1 fw-medium' : 'bg-transparent']"
            style="border-radius: var(--radius); cursor: pointer"
            :aria-pressed="item.id === day.id"
            @click="pickDay(item.id)"
          >
            {{ item.label }}
          </button>
        </div>
        <div>
          <p class="small fw-medium mb-2">Available times</p>
          <div class="d-flex flex-wrap gap-2">
            <Button
              v-for="time in day.available"
              :key="time"
              type="button"
              size="sm"
              :variant="slot === time ? 'secondary' : 'outline'"
              @click="slot = time"
            >
              {{ time }}
            </Button>
          </div>
        </div>
      </Col>

      <Col :lg="7">
        <form
          class="border p-4 d-flex flex-column gap-4 h-100"
          style="border-radius: var(--radius)"
          @submit.prevent="confirm"
        >
          <div class="d-flex align-items-center justify-content-between gap-2">
            <h2 class="h6 mb-0">Your details</h2>
            <Badge variant="outline">{{ slot ? `${day.label} · ${slot}` : "Pick a slot" }}</Badge>
          </div>
          <Field>
            <FieldLabel for="booking-name">Name</FieldLabel>
            <Input id="booking-name" v-model="name" autocomplete="name" />
          </Field>
          <Field>
            <FieldLabel for="booking-email">Email</FieldLabel>
            <Input id="booking-email" v-model="email" type="email" autocomplete="email" />
          </Field>
          <Button type="submit" :disabled="!slot || !name.trim() || !email.trim()">Confirm booking</Button>
        </form>
      </Col>
    </Row>
  </main>
</template>
