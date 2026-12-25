<script setup lang="ts">
import { computed, ref } from "vue";
import { CalendarPlus, Check } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

const attendees = [
  { id: "a1", name: "Amara Osei", initials: "AO", busy: ["10:00", "14:00"] },
  { id: "a2", name: "Noah Kim", initials: "NK", busy: ["11:00", "15:00"] },
  { id: "a3", name: "Priya Nair", initials: "PN", busy: ["09:00", "13:00"] },
];

const slots = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];

const title = ref("Blocks design review");
const duration = ref("30");
const selected = ref<string | null>(null);
const booked = ref(false);

const availability = slots.map((slot) => {
  const free = attendees.filter((person) => !person.busy.includes(slot));
  return { slot, freeCount: free.length, free };
});

const best = computed(() => availability.filter((item) => item.freeCount === attendees.length));

function select(slot: string) {
  selected.value = slot;
  booked.value = false;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 64rem">
    <header>
      <p class="fg-3 small mb-1">Calendar</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Find a time</h1>
    </header>

    <Row class="g-4">
      <Col :lg="4" class="d-flex flex-column gap-4">
        <Field>
          <FieldLabel for="meeting-title">Meeting title</FieldLabel>
          <Input id="meeting-title" v-model="title" />
        </Field>
        <Field>
          <FieldLabel for="meeting-duration">Duration (minutes)</FieldLabel>
          <select id="meeting-duration" v-model="duration" class="form-control">
            <option value="15">15</option>
            <option value="30">30</option>
            <option value="45">45</option>
            <option value="60">60</option>
          </select>
        </Field>
        <div class="d-flex flex-column gap-2">
          <p class="small fw-medium mb-0">Attendees</p>
          <ul class="list-unstyled mb-0 d-flex flex-column gap-2">
            <li v-for="person in attendees" :key="person.id" class="d-flex align-items-center gap-2">
              <Avatar size="sm">
                <AvatarFallback>{{ person.initials }}</AvatarFallback>
              </Avatar>
              <span class="small">{{ person.name }}</span>
            </li>
          </ul>
        </div>
        <p v-if="best.length > 0" class="fg-3 small mb-0">
          {{ best.length }} open slot{{ best.length === 1 ? "" : "s" }} for everyone.
        </p>
      </Col>

      <Col :lg="8">
        <div class="border" style="border-radius: var(--radius)">
          <div class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between">
            <h2 class="h6 mb-0">Thursday, Mar 12</h2>
            <Badge variant="outline">{{ duration }} min</Badge>
          </div>
          <ul class="list-unstyled mb-0">
            <li v-for="(item, idx) in availability" :key="item.slot" :class="idx > 0 ? 'border-top' : ''">
              <button
                type="button"
                :disabled="item.freeCount !== attendees.length || booked"
                :class="[
                  'w-100 text-start border-0 p-3 d-flex align-items-center justify-content-between gap-3',
                  selected === item.slot ? 'bg-1' : 'bg-transparent',
                ]"
                :style="{
                  cursor: item.freeCount === attendees.length && !booked ? 'pointer' : 'not-allowed',
                  opacity: item.freeCount === attendees.length ? 1 : 0.45,
                }"
                @click="select(item.slot)"
              >
                <span class="font-monospace small fw-medium">{{ item.slot }}</span>
                <span class="fg-3 small">
                  {{ item.freeCount === attendees.length ? "Everyone free" : `${item.freeCount}/${attendees.length} free` }}
                </span>
                <Check v-if="selected === item.slot" :size="16" aria-hidden="true" />
              </button>
            </li>
          </ul>
        </div>

        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mt-3">
          <p class="fg-3 small mb-0">
            {{ selected ? `Selected ${selected} for ${title || "untitled meeting"}` : "Pick an open slot to continue." }}
          </p>
          <Button type="button" size="sm" :disabled="!selected || booked" @click="booked = true">
            <CalendarPlus :size="14" aria-hidden="true" />
            {{ booked ? "Scheduled" : "Schedule meeting" }}
          </Button>
        </div>
      </Col>
    </Row>
  </main>
</template>
