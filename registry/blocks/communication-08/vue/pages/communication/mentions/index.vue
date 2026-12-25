<script setup lang="ts">
import { computed, ref } from "vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

const people = [
  { id: "p1", name: "Elena Voss", handle: "elena", initials: "EV", role: "Design" },
  { id: "p2", name: "Mei Lin", handle: "mei", initials: "ML", role: "Product" },
  { id: "p3", name: "Samir Rahman", handle: "samir", initials: "SR", role: "Engineering" },
  { id: "p4", name: "Jon Park", handle: "jon", initials: "JP", role: "Docs" },
];

const value = ref("Can @");
const activeIndex = ref(0);

const mentionQuery = computed(() => {
  const match = value.value.match(/@([\w.-]*)$/);
  return match ? match[1].toLowerCase() : null;
});

const suggestions = computed(() => {
  const query = mentionQuery.value;
  if (query === null) return [];
  return people.filter((p) => p.handle.includes(query) || p.name.toLowerCase().includes(query));
});

function insertMention(handle: string) {
  value.value = value.value.replace(/@([\w.-]*)$/, `@${handle} `);
  activeIndex.value = 0;
}

function onKeydown(e: KeyboardEvent) {
  const count = suggestions.value.length;
  if (!count) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    activeIndex.value = (activeIndex.value + 1) % count;
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    activeIndex.value = (activeIndex.value - 1 + count) % count;
  } else if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    insertMention(suggestions.value[activeIndex.value].handle);
  } else if (e.key === "Escape") {
    value.value = value.value.replace(/@([\w.-]*)$/, "@");
  }
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 36rem">
    <header class="mb-4">
      <p class="fg-3 small mb-1">Composer</p>
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Mention people</h1>
    </header>

    <form class="d-flex flex-column gap-3 position-relative" @submit.prevent>
      <Field>
        <FieldLabel for="mention-note">Note</FieldLabel>
        <Textarea
          id="mention-note"
          v-model="value"
          :rows="4"
          aria-autocomplete="list"
          :aria-controls="suggestions.length ? 'mention-list' : undefined"
          :aria-expanded="suggestions.length > 0"
          @keydown="onKeydown"
        />
      </Field>

      <ul
        v-if="suggestions.length > 0"
        id="mention-list"
        role="listbox"
        aria-label="People"
        class="list-unstyled mb-0 border bg-body shadow-sm p-1 position-absolute w-100"
        style="top: 100%; z-index: 2; border-radius: var(--radius)"
      >
        <li v-for="(p, i) in suggestions" :key="p.id" role="option" :aria-selected="i === activeIndex">
          <button
            type="button"
            class="w-100 border-0 text-start d-flex align-items-center gap-3 px-2 py-2"
            :style="{
              background: i === activeIndex ? 'var(--muted)' : 'transparent',
              color: 'var(--foreground)',
              borderRadius: 'calc(var(--radius) - 2px)',
              cursor: 'pointer',
            }"
            @mouseenter="activeIndex = i"
            @click="insertMention(p.handle)"
          >
            <Avatar><AvatarFallback>{{ p.initials }}</AvatarFallback></Avatar>
            <span class="min-w-0">
              <span class="d-block fw-medium small">{{ p.name }}</span>
              <span class="fg-3" style="font-size: 0.75rem">@{{ p.handle }} · {{ p.role }}</span>
            </span>
          </button>
        </li>
      </ul>

      <Button type="submit" class="align-self-start">Share note</Button>
    </form>
  </main>
</template>
