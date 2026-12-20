<script setup lang="ts">
import { computed, ref } from "vue";
import { Plus, Search } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";

interface Note {
  id: string;
  title: string;
  body: string;
  tags: string[];
  updated: string;
}

const seed: Note[] = [
  {
    id: "n1",
    title: "Block composition checklist",
    body: "Vary layouts: hairline list, inverted band, split inspector, table grid. Keep tokens only.",
    tags: ["design", "blocks"],
    updated: "Today",
  },
  {
    id: "n2",
    title: "Meeting with design systems",
    body: "Align on sticky note colors for the whiteboard demo. Prefer bg-1 over custom hex.",
    tags: ["meeting"],
    updated: "Yesterday",
  },
  {
    id: "n3",
    title: "SQL console ideas",
    body: "History on the left, editor on top, results below. Fake query latency is fine.",
    tags: ["dev", "blocks"],
    updated: "Mon",
  },
];

const notes = ref<Note[]>(seed);
const selectedId = ref(seed[0].id);
const query = ref("");
const selected = computed(() => notes.value.find((note) => note.id === selectedId.value) ?? notes.value[0]);

const visible = computed(() => {
  const q = query.value.toLowerCase();
  return notes.value.filter(
    (note) =>
      note.title.toLowerCase().includes(q) ||
      note.body.toLowerCase().includes(q) ||
      note.tags.some((tag) => tag.includes(q)),
  );
});

function updateSelected(patch: Partial<Note>) {
  const id = selected.value.id;
  notes.value = notes.value.map((note) => (note.id === id ? { ...note, ...patch, updated: "Just now" } : note));
}

// The editor reads the selected note and writes back through updateSelected.
const title = computed({
  get: () => selected.value.title,
  set: (value: string | number | undefined) => updateSelected({ title: String(value ?? "") }),
});
const body = computed({
  get: () => selected.value.body,
  set: (value: string | undefined) => updateSelected({ body: value ?? "" }),
});

function createNote() {
  const id = `n${Date.now()}`;
  const note: Note = { id, title: "Untitled note", body: "", tags: ["draft"], updated: "Just now" };
  notes.value = [note, ...notes.value];
  selectedId.value = id;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Library</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Notes</h1>
      </div>
      <Button type="button" size="sm" @click="createNote">
        <Plus :size="14" aria-hidden="true" />
        New note
      </Button>
    </header>

    <Row class="g-4">
      <Col :lg="4" class="d-flex flex-column gap-3">
        <InputGroup>
          <InputGroupAddon>
            <Search :size="14" aria-hidden="true" />
          </InputGroupAddon>
          <Input v-model="query" placeholder="Search notes..." aria-label="Search notes" />
        </InputGroup>
        <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
          <li v-if="visible.length === 0" class="p-4 fg-3 small">No notes match your search.</li>
          <template v-else>
            <li v-for="(note, idx) in visible" :key="note.id" :class="idx > 0 ? 'border-top' : ''">
              <button
                type="button"
                :class="[
                  'w-100 text-start border-0 p-3 d-flex flex-column gap-1',
                  note.id === selected.id ? 'bg-1' : 'bg-transparent',
                ]"
                style="cursor: pointer"
                @click="selectedId = note.id"
              >
                <span class="small fw-medium">{{ note.title }}</span>
                <span class="fg-3" style="font-size: 0.75rem">{{ note.updated }}</span>
              </button>
            </li>
          </template>
        </ul>
      </Col>

      <Col :lg="8" class="d-flex flex-column gap-3">
        <Input
          v-model="title"
          aria-label="Note title"
          class="border-0 shadow-none px-0 fw-semibold"
          style="font-size: 1.5rem; letter-spacing: -0.03em"
        />
        <div class="d-flex flex-wrap gap-2">
          <Chip v-for="tag in selected.tags" :key="tag">{{ tag }}</Chip>
          <Badge variant="outline">{{ selected.updated }}</Badge>
        </div>
        <Textarea v-model="body" aria-label="Note body" :rows="14" />
      </Col>
    </Row>
  </main>
</template>
