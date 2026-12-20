<script setup lang="ts">
import { computed, ref } from "vue";
import { ArrowRight, CircleCheck } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Col, Row } from "@/components/ui/grid";
import { Progress } from "@/components/ui/progress";

const initialTasks = [
  { id: "workspace", title: "Confirm workspace details", note: "Set the name, URL, and default timezone.", time: "1 min", done: true },
  { id: "passkey", title: "Add a passkey or 2FA", note: "Protect reviews and billing with hardware-backed sign-in.", time: "1 min", done: true },
  { id: "project", title: "Create your first brief", note: "Start from a blank note or import a Markdown document.", time: "2 min", done: false },
  { id: "teammates", title: "Invite two teammates", note: "Bring someone who reviews your drafts each week.", time: "1 min", done: false },
  { id: "friday", title: "Schedule the Friday note", note: "Pick a delivery time and who receives the digest.", time: "1 min", done: false },
];

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
const tasks = ref(initialTasks);
const dismissed = ref(false);

const completed = computed(() => tasks.value.filter((task) => task.done).length);
const percent = computed(() => Math.round((completed.value / tasks.value.length) * 100));

function toggle(id: string) {
  tasks.value = tasks.value.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
    <div class="w-100" style="max-width: 60rem">
      <div
        v-if="dismissed"
        role="status"
        class="border-top border-bottom py-5 d-flex flex-wrap align-items-center justify-content-between gap-3"
      >
        <p class="mb-0">Checklist dismissed. You can reopen it anytime from Workspace settings.</p>
        <Button type="button" variant="outline" size="sm" @click="dismissed = false">Show checklist</Button>
      </div>
      <Row v-else :gutter="6" class="align-items-start">
        <Col :span="12" :lg="4">
          <div class="d-flex flex-column gap-4">
            <div>
              <p class="fg-3 small mb-2">Getting started</p>
              <p
                class="mb-1 fw-semibold"
                style="font-size: clamp(2.5rem, 5vw, 3.75rem); letter-spacing: -0.05em; line-height: 1; font-variant-numeric: tabular-nums"
              >
                {{ completed }}/{{ tasks.length }}
              </p>
              <p class="fg-3 small mb-0">
                {{ completed === tasks.length ? "All steps complete." : `${tasks.length - completed} steps remaining` }}
              </p>
            </div>

            <Progress :value="percent" aria-label="Onboarding checklist progress" />

            <p class="fg-3 small mb-0" style="line-height: 1.55">
              Complete these in any order. Everything stays editable after setup.
            </p>

            <div>
              <Button type="button" variant="ghost" size="sm" class="px-0" @click="dismissed = true">
                Dismiss checklist
              </Button>
            </div>
          </div>
        </Col>

        <Col :span="12" :lg="8">
          <h1 class="visually-hidden">Onboarding checklist</h1>
          <ul class="list-unstyled mb-0">
            <li
              v-for="task in tasks"
              :key="task.id"
              class="border-top py-4 d-flex align-items-start justify-content-between gap-3"
            >
              <div class="d-flex align-items-start gap-3">
                <Checkbox
                  :id="`task-${task.id}`"
                  :model-value="task.done"
                  class="mt-1"
                  @update:model-value="toggle(task.id)"
                />
                <div>
                  <label
                    :for="`task-${task.id}`"
                    :class="task.done ? 'fw-medium fg-3 text-decoration-line-through d-block' : 'fw-medium d-block'"
                    style="cursor: pointer"
                  >
                    {{ task.title }}
                  </label>
                  <p class="fg-3 small mb-0 mt-1">{{ task.note }}</p>
                </div>
              </div>
              <div class="d-flex align-items-center gap-2 flex-shrink-0">
                <span class="fg-3 small d-none sm:d-inline" style="font-variant-numeric: tabular-nums">
                  {{ task.time }}
                </span>
                <Badge v-if="task.done" variant="secondary">Done</Badge>
                <Button v-else type="button" variant="outline" size="sm" @click="toggle(task.id)">
                  Start
                  <ArrowRight :size="14" aria-hidden="true" />
                </Button>
              </div>
            </li>
          </ul>

          <div
            v-if="completed === tasks.length"
            role="status"
            class="border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3"
          >
            <span class="d-inline-flex align-items-center gap-2 fw-medium">
              <CircleCheck :size="16" aria-hidden="true" />
              Northwind is ready for your team.
            </span>
            <Button as="a" href="#">Open workspace</Button>
          </div>
        </Col>
      </Row>
    </div>
  </main>
</template>
