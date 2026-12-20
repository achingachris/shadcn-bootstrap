<script setup lang="ts">
import { computed, ref } from "vue";

import { Chip, ChipRemove } from "@/components/ui/chip";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const suggestions = ["forms", "accessibility", "bootstrap", "charts", "blocks", "theming", "react", "vue"];

const tags = ref(["forms", "accessibility"]);
const draft = ref("");

const available = computed(() =>
  suggestions.filter(
    (tag) =>
      !tags.value.includes(tag) &&
      (!draft.value.trim() || tag.toLowerCase().includes(draft.value.trim().toLowerCase())),
  ),
);

function add(tag: string) {
  const next = tag.trim().toLowerCase();
  if (!next || tags.value.includes(next)) return;
  tags.value = [...tags.value, next];
  draft.value = "";
}

function remove(tag: string) {
  tags.value = tags.value.filter((t) => t !== tag);
}

function setDraft(value: string | number | undefined) {
  draft.value = String(value ?? "");
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key === "Enter") {
    event.preventDefault();
    add(draft.value);
  }
  if (event.key === "Backspace" && !draft.value && tags.value.length) {
    tags.value = tags.value.slice(0, -1);
  }
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Tags</h1>
      <p class="fg-3 mb-0">Add from suggestions or type a new tag and press Enter.</p>
    </header>

    <Field>
      <FieldLabel for="tag-input">Post tags</FieldLabel>
      <div class="border p-2 d-flex flex-wrap align-items-center gap-2" style="border-radius: var(--radius)">
        <Chip v-for="tag in tags" :key="tag" variant="outline">
          {{ tag }}
          <ChipRemove :aria-label="`Remove ${tag}`" @click="remove(tag)" />
        </Chip>
        <Input
          id="tag-input"
          class="border-0 shadow-none flex-grow-1"
          style="min-width: 8rem; width: auto"
          :model-value="draft"
          :placeholder="tags.length ? 'Add another' : 'Add a tag'"
          @update:model-value="setDraft"
          @keydown="onKeyDown"
        />
      </div>
      <FieldDescription>Enter adds · Backspace removes the last tag.</FieldDescription>
    </Field>

    <section v-if="available.length > 0">
      <h2 class="h6 mb-2">Suggestions</h2>
      <div class="d-flex flex-wrap gap-2">
        <Chip v-for="tag in available" :key="tag" variant="outline" :pressed="false" @update:pressed="add(tag)">
          {{ tag }}
        </Chip>
      </div>
    </section>
  </main>
</template>
