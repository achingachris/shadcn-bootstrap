<script setup lang="ts">
import { ref } from "vue";
// Ellipsis is lucide-react's MoreHorizontal (@lucide/vue keeps that name only as a deprecated alias).
import { Ellipsis } from "@lucide/vue";

import { Button } from "@/components/ui/button";

const notes = [
  { id: "n1", title: "Sprint retro notes", meta: "Edited 2h ago" },
  { id: "n2", title: "Vendor follow-ups", meta: "Edited yesterday" },
  { id: "n3", title: "Launch checklist", meta: "Edited Mon" },
];

const open = ref(true);
const status = ref("Choose an action for Launch checklist.");

function run(label: string) {
  status.value = `${label} selected.`;
  open.value = false;
}

function cancel() {
  status.value = "Canceled.";
  open.value = false;
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
    <div :class="$style.frame" aria-label="Phone preview">
      <header class="px-3 py-3 border-bottom d-flex align-items-center justify-content-between gap-2">
        <div>
          <p class="fg-3 small mb-0">Files</p>
          <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Notes</h1>
        </div>
        <Button
          type="button"
          size="icon"
          variant="ghost"
          aria-label="Open actions for Launch checklist"
          :aria-expanded="open"
          @click="open = true"
        >
          <Ellipsis :size="18" aria-hidden="true" />
        </Button>
      </header>

      <ul class="list-unstyled mb-0 flex-fill overflow-auto px-3">
        <li v-for="(note, index) in notes" :key="note.id" :class="['py-3', { 'border-top': index > 0 }]">
          <p class="mb-0 fw-medium">{{ note.title }}</p>
          <p class="fg-3 small mb-0">{{ note.meta }}</p>
        </li>
      </ul>

      <p class="px-3 py-3 border-top small fg-3 mb-0" role="status">
        {{ status }}
      </p>

      <template v-if="open">
        <button type="button" :class="$style.scrim" aria-label="Dismiss action sheet" @click="open = false" />
        <div :class="$style.sheet" role="dialog" aria-modal="true" aria-label="Note actions">
          <div :class="$style.group">
            <button type="button" :class="$style.action" @click="run('Share')">Share</button>
            <button type="button" :class="$style.action" @click="run('Duplicate')">Duplicate</button>
            <button type="button" :class="[$style.action, $style.destructive]" @click="run('Delete')">
              Delete note
            </button>
          </div>
          <button type="button" :class="[$style.action, $style.cancel]" @click="cancel">Cancel</button>
        </div>
      </template>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .frame {
    width: 100%;
    max-width: 375px;
    height: 720px;
    margin-inline: auto;
    border: 1px solid var(--border);
    border-radius: 1.75rem;
    overflow: hidden;
    position: relative;
    background: var(--background);
    display: flex;
    flex-direction: column;
  }

  .scrim {
    position: absolute;
    inset: 0;
    background: color-mix(in oklab, var(--foreground) 42%, transparent);
    z-index: 2;
  }

  .sheet {
    position: absolute;
    inset-inline: 0.75rem;
    bottom: 0.75rem;
    z-index: 3;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .group {
    overflow: hidden;
    border-radius: var(--radius);
    background: var(--background);
    border: 1px solid var(--border);
  }

  .action {
    width: 100%;
    min-height: 3rem;
    border: 0;
    background: transparent;
    color: inherit;
    padding: 0.75rem 1rem;
    text-align: center;
  }

  .action + .action {
    border-top: 1px solid var(--border);
  }

  .destructive {
    color: var(--destructive);
  }

  .cancel {
    border-radius: var(--radius);
    background: var(--background);
    border: 1px solid var(--border);
    min-height: 3rem;
    font-weight: 600;
  }

  @media (prefers-reduced-motion: reduce) {
    .scrim,
    .sheet {
      transition: none;
    }
  }
}
</style>
