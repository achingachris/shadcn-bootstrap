<script setup lang="ts">
import { ref } from "vue";
import { Plus } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

type Priority = "High" | "Medium" | "Low";

interface Task {
  id: string;
  title: string;
  section: string;
  priority: Priority;
  done: boolean;
}

const seed: Task[] = [
  { id: "t1", title: "Ship registry manifests for blocks", section: "Today", priority: "High", done: false },
  { id: "t2", title: "Review dark mode on timesheet grid", section: "Today", priority: "Medium", done: false },
  { id: "t3", title: "Draft incident status template", section: "Today", priority: "Low", done: true },
  { id: "t4", title: "Sync calendar booking copy with design", section: "This week", priority: "High", done: false },
  { id: "t5", title: "Audit SQL console empty state", section: "This week", priority: "Medium", done: false },
  { id: "t6", title: "Archive completed sprint notes", section: "Later", priority: "Low", done: false },
];

const sections = ["Today", "This week", "Later"];

const tasks = ref<Task[]>(seed);
const draft = ref("");
const section = ref("Today");

function addTask() {
  const title = draft.value.trim();
  if (!title) return;
  tasks.value = [
    { id: `t${Date.now()}`, title, section: section.value, priority: "Medium", done: false },
    ...tasks.value,
  ];
  draft.value = "";
}

function toggle(id: string) {
  tasks.value = tasks.value.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
}

function itemsIn(name: string) {
  return tasks.value.filter((t) => t.section === name);
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 42rem">
    <header class="d-flex flex-column gap-3">
      <div>
        <p class="fg-3 small mb-1">Workspace</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Tasks</h1>
      </div>
      <form class="d-flex flex-wrap gap-2" @submit.prevent="addTask">
        <Input
          v-model="draft"
          placeholder="Add a task..."
          aria-label="New task title"
          class="flex-grow-1"
          style="min-width: 12rem"
        />
        <select v-model="section" class="form-control" aria-label="Section" style="width: 8.5rem">
          <option v-for="s in sections" :key="s" :value="s">{{ s }}</option>
        </select>
        <Button type="submit" size="sm">
          <Plus :size="14" aria-hidden="true" />
          Add
        </Button>
      </form>
    </header>

    <section v-for="name in sections" :key="name" class="d-flex flex-column gap-2">
      <div class="d-flex align-items-center justify-content-between border-bottom pb-2">
        <h2 class="h6 mb-0">{{ name }}</h2>
        <span class="fg-3 small">{{ itemsIn(name).filter((t) => !t.done).length }} open</span>
      </div>
      <p v-if="itemsIn(name).length === 0" class="fg-3 small mb-0 py-3">No tasks in this section.</p>
      <ul v-else class="list-unstyled mb-0 d-flex flex-column">
        <li v-for="task in itemsIn(name)" :key="task.id" class="d-flex align-items-center gap-3 py-3 border-bottom">
          <Checkbox
            :model-value="task.done"
            :aria-label="`Mark ${task.title} ${task.done ? 'incomplete' : 'complete'}`"
            @update:model-value="toggle(task.id)"
          />
          <span :class="['flex-grow-1 small', task.done ? 'fg-3 text-decoration-line-through' : 'fw-medium']">
            {{ task.title }}
          </span>
          <Badge variant="outline">{{ task.priority }}</Badge>
        </li>
      </ul>
    </section>
  </main>
</template>
