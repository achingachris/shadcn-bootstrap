<script setup lang="ts">
import { ref } from "vue";
import { ArrowLeft, Plus } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

interface Subtask {
  id: string;
  title: string;
  done: boolean;
}

const activity = [
  { id: "a1", who: "AO", name: "Amara Osei", text: "Moved priority to High", when: "2h ago" },
  { id: "a2", who: "NK", name: "Noah Kim", text: "Added subtask for RTL audit", when: "Yesterday" },
  { id: "a3", who: "PN", name: "Priya Nair", text: "Assigned to Design systems", when: "Mon" },
];

const title = ref("Ship registry manifests for blocks");
const description = ref(
  "Finish the productivity category so every catalog entry has a React page and a valid block manifest.",
);
const status = ref("In progress");
const priority = ref("High");
const assignee = ref("Amara Osei");
const subtasks = ref<Subtask[]>([
  { id: "s1", title: "Write task list block", done: true },
  { id: "s2", title: "Write task detail properties", done: false },
  { id: "s3", title: "Typecheck React pages", done: false },
]);
const newSubtask = ref("");

function addSubtask() {
  const clean = newSubtask.value.trim();
  if (!clean) return;
  subtasks.value = [...subtasks.value, { id: `s${Date.now()}`, title: clean, done: false }];
  newSubtask.value = "";
}

function toggleSubtask(id: string) {
  subtasks.value = subtasks.value.map((s) => (s.id === id ? { ...s, done: !s.done } : s));
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 72rem">
    <div class="d-flex align-items-center gap-2">
      <Button type="button" variant="ghost" size="icon" aria-label="Back to tasks">
        <ArrowLeft :size="16" aria-hidden="true" />
      </Button>
      <p class="fg-3 small mb-0">Tasks / T-248</p>
    </div>

    <Row class="g-5">
      <Col :lg="8" class="d-flex flex-column gap-4">
        <Input
          v-model="title"
          aria-label="Task title"
          class="border-0 shadow-none px-0 fw-semibold"
          style="font-size: clamp(1.5rem, 3vw, 1.875rem); letter-spacing: -0.04em"
        />
        <Field>
          <FieldLabel for="task-description">Description</FieldLabel>
          <Textarea id="task-description" v-model="description" :rows="4" />
        </Field>

        <section class="d-flex flex-column gap-3">
          <div class="d-flex align-items-center justify-content-between">
            <h2 class="h6 mb-0">Subtasks</h2>
            <span class="fg-3 small">{{ subtasks.filter((s) => s.done).length }}/{{ subtasks.length }}</span>
          </div>
          <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
            <li
              v-for="(sub, idx) in subtasks"
              :key="sub.id"
              :class="['d-flex align-items-center gap-3 p-3', { 'border-top': idx > 0 }]"
            >
              <Checkbox :model-value="sub.done" :aria-label="sub.title" @update:model-value="toggleSubtask(sub.id)" />
              <span :class="['small', { 'fg-3 text-decoration-line-through': sub.done }]">{{ sub.title }}</span>
            </li>
          </ul>
          <form class="d-flex gap-2" @submit.prevent="addSubtask">
            <Input v-model="newSubtask" placeholder="Add a subtask..." aria-label="New subtask" />
            <Button type="submit" size="sm" variant="outline">
              <Plus :size="14" aria-hidden="true" />
              Add
            </Button>
          </form>
        </section>

        <section class="d-flex flex-column gap-3">
          <h2 class="h6 mb-0">Activity</h2>
          <ul class="list-unstyled mb-0 d-flex flex-column gap-3">
            <li v-for="item in activity" :key="item.id" class="d-flex gap-3">
              <Avatar size="sm">
                <AvatarFallback>{{ item.who }}</AvatarFallback>
              </Avatar>
              <div class="flex-grow-1">
                <p class="small mb-0">
                  <span class="fw-medium">{{ item.name }}</span>{{ " " }}<span class="fg-3">{{ item.text }}</span>
                </p>
                <p class="fg-3 mb-0" style="font-size: 0.75rem">{{ item.when }}</p>
              </div>
            </li>
          </ul>
        </section>
      </Col>

      <Col :lg="4">
        <aside class="border p-4 d-flex flex-column gap-4" style="border-radius: var(--radius)">
          <h2 class="h6 mb-0">Properties</h2>
          <Field>
            <FieldLabel for="task-status">Status</FieldLabel>
            <select id="task-status" v-model="status" class="form-control">
              <option>Backlog</option>
              <option>In progress</option>
              <option>Review</option>
              <option>Done</option>
            </select>
          </Field>
          <Field>
            <FieldLabel for="task-priority">Priority</FieldLabel>
            <select id="task-priority" v-model="priority" class="form-control">
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </Field>
          <Field>
            <FieldLabel for="task-assignee">Assignee</FieldLabel>
            <Input id="task-assignee" v-model="assignee" />
          </Field>
          <Separator />
          <div class="d-flex flex-wrap gap-2">
            <Badge variant="outline">Design systems</Badge>
            <Badge variant="outline">Blocks</Badge>
          </div>
        </aside>
      </Col>
    </Row>
  </main>
</template>
