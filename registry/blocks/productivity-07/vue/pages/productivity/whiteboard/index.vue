<script setup lang="ts">
import { ref } from "vue";
import { MousePointer2, StickyNote, Trash2, Type } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

type Tool = "select" | "note" | "text";

interface Note {
  id: string;
  text: string;
  x: number;
  y: number;
  tone: "bg-1" | "bg-body";
}

const seed: Note[] = [
  { id: "n1", text: "Ship productivity blocks before overlays", x: 8, y: 12, tone: "bg-1" },
  { id: "n2", text: "Keep compositions varied across the set", x: 36, y: 28, tone: "bg-body" },
  { id: "n3", text: "Inverted surface for the timer only", x: 62, y: 16, tone: "bg-1" },
];

const tool = ref<Tool>("select");
const notes = ref<Note[]>(seed);
const selectedId = ref<string | null>("n1");

function addNote(event: MouseEvent) {
  if (tool.value !== "note") return;
  const rect = (event.currentTarget as HTMLDivElement).getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;
  const id = `n${Date.now()}`;
  notes.value = [...notes.value, { id, text: "New sticky", x: Math.min(x, 78), y: Math.min(y, 70), tone: "bg-1" }];
  selectedId.value = id;
  tool.value = "select";
}

function removeSelected() {
  if (!selectedId.value) return;
  notes.value = notes.value.filter((note) => note.id !== selectedId.value);
  selectedId.value = null;
}

function selectNote(id: string) {
  selectedId.value = id;
  tool.value = "select";
}

function updateText(id: string, event: Event) {
  const text = (event.target as HTMLTextAreaElement).value;
  notes.value = notes.value.map((item) => (item.id === id ? { ...item, text } : item));
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style="max-width: 72rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Workshop</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Whiteboard</h1>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <ButtonGroup>
          <Button
            type="button"
            size="sm"
            :variant="tool === 'select' ? 'secondary' : 'outline'"
            :aria-pressed="tool === 'select'"
            @click="tool = 'select'"
          >
            <MousePointer2 :size="14" aria-hidden="true" />
            Select
          </Button>
          <Button
            type="button"
            size="sm"
            :variant="tool === 'note' ? 'secondary' : 'outline'"
            :aria-pressed="tool === 'note'"
            @click="tool = 'note'"
          >
            <StickyNote :size="14" aria-hidden="true" />
            Sticky
          </Button>
          <Button
            type="button"
            size="sm"
            :variant="tool === 'text' ? 'secondary' : 'outline'"
            :aria-pressed="tool === 'text'"
            disabled
            title="Text tool is a placeholder in this demo"
            @click="tool = 'text'"
          >
            <Type :size="14" aria-hidden="true" />
            Text
          </Button>
        </ButtonGroup>
        <Button type="button" size="sm" variant="outline" :disabled="!selectedId" @click="removeSelected">
          <Trash2 :size="14" aria-hidden="true" />
          Delete
        </Button>
      </div>
    </header>

    <div
      :class="['border', $style.canvas]"
      role="application"
      aria-label="Whiteboard canvas. Choose Sticky then click to add a note."
      @click="addNote"
    >
      <textarea
        v-for="note in notes"
        :key="note.id"
        :class="[$style.note, note.tone]"
        :style="{
          left: `${note.x}%`,
          top: `${note.y}%`,
          outline: selectedId === note.id ? '2px solid var(--foreground)' : undefined,
          outlineOffset: selectedId === note.id ? '2px' : undefined,
        }"
        :value="note.text"
        aria-label="Sticky note"
        @click.stop="selectNote(note.id)"
        @input="updateText(note.id, $event)"
      />
    </div>

    <p class="fg-3 small mb-0">
      {{ tool === "note" ? "Click the canvas to place a sticky note." : `${notes.length} notes on the board.` }}
    </p>
  </main>
</template>

<style module>
@layer custom {
  .canvas {
    position: relative;
    min-height: 28rem;
    background-color: var(--background);
    background-image:
      linear-gradient(color-mix(in oklab, var(--border) 70%, transparent) 1px, transparent 1px),
      linear-gradient(90deg, color-mix(in oklab, var(--border) 70%, transparent) 1px, transparent 1px);
    background-size: 24px 24px;
    border-radius: var(--radius);
    overflow: hidden;
  }

  .note {
    position: absolute;
    width: 10.5rem;
    min-height: 7.5rem;
    padding: 0.75rem;
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) * 0.75);
    box-shadow: none;
    resize: none;
    font: inherit;
    font-size: 0.875rem;
    line-height: 1.4;
    color: var(--foreground);
  }

  .note:focus-visible {
    outline: 2px solid var(--ring);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: no-preference) {
    .note {
      transition: transform 160ms ease, box-shadow 160ms ease;
    }
  }
}
</style>
