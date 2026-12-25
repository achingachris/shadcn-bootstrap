<script setup lang="ts">
import { computed, ref } from "vue";
import { CheckCircle2, ChevronDown, ChevronUp } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

type Answer = { id: string; author: string; initials: string; body: string; votes: number; accepted?: boolean };

const qVotes = ref(12);
const answers = ref<Answer[]>([
  {
    id: "a1",
    author: "Mei Lin",
    initials: "ML",
    votes: 8,
    accepted: true,
    body: "Put shadcn-bootstrap rules in @layer custom, keep the bridge :root unlayered, and confirm class names in bootstrap.css before you write utilities.",
  },
  {
    id: "a2",
    author: "Samir Rahman",
    initials: "SR",
    votes: 3,
    body: "Responsive prefixes flipped in v6: use md:d-flex, not d-md-flex. That alone fixed most of our layout bugs.",
  },
]);

// The accepted answer first, then the rest by votes.
const sorted = computed(() =>
  answers.value.slice().sort((a, b) => Number(b.accepted) - Number(a.accepted) || b.votes - a.votes),
);

function voteAnswer(id: string, delta: 1 | -1) {
  answers.value = answers.value.map((a) => (a.id === id ? { ...a, votes: a.votes + delta } : a));
}

function accept(id: string) {
  answers.value = answers.value.map((a) => ({ ...a, accepted: a.id === id }));
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 44rem">
    <article class="d-flex gap-3">
      <div class="d-flex flex-column align-items-center gap-1" style="min-width: 2.5rem">
        <Button type="button" size="icon-sm" variant="ghost" aria-label="Upvote question" @click="qVotes++">
          <ChevronUp :size="18" />
        </Button>
        <span class="fw-semibold" style="font-variant-numeric: tabular-nums">{{ qVotes }}</span>
        <Button type="button" size="icon-sm" variant="ghost" aria-label="Downvote question" @click="qVotes--">
          <ChevronDown :size="18" />
        </Button>
      </div>
      <div class="min-w-0">
        <div class="d-flex flex-wrap gap-2 mb-2">
          <Badge variant="outline">CSS</Badge>
          <Badge variant="outline">Bootstrap 6</Badge>
        </div>
        <h1 class="h3 mb-3" style="letter-spacing: -0.03em">
          Where should custom component styles live relative to Bootstrap layers?
        </h1>
        <p class="mb-3" style="line-height: 1.6">
          We are porting a card and need the cascade to respect helpers and utilities. What is the recommended layer and bridge setup?
        </p>
        <div class="d-flex align-items-center gap-2 fg-3 small">
          <Avatar><AvatarFallback>JP</AvatarFallback></Avatar>
          Asked by Jon Park · 4h ago
        </div>
      </div>
    </article>

    <Separator />

    <h2 class="h5 mb-0">{{ answers.length }} answers</h2>

    <ul class="list-unstyled d-flex flex-column gap-4 mb-0">
      <li
        v-for="a in sorted"
        :key="a.id"
        class="d-flex gap-3 border p-3"
        :style="{ borderRadius: 'var(--radius)', borderColor: a.accepted ? 'var(--foreground)' : undefined }"
      >
        <div class="d-flex flex-column align-items-center gap-1">
          <Button type="button" size="icon-sm" variant="ghost" aria-label="Upvote answer" @click="voteAnswer(a.id, 1)">
            <ChevronUp :size="18" />
          </Button>
          <span class="fw-semibold" style="font-variant-numeric: tabular-nums">{{ a.votes }}</span>
          <Button type="button" size="icon-sm" variant="ghost" aria-label="Downvote answer" @click="voteAnswer(a.id, -1)">
            <ChevronDown :size="18" />
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            :aria-label="a.accepted ? 'Accepted answer' : 'Accept answer'"
            :aria-pressed="!!a.accepted"
            @click="accept(a.id)"
          >
            <CheckCircle2 :size="18" :style="{ color: a.accepted ? 'var(--foreground)' : undefined }" />
          </Button>
        </div>
        <div class="min-w-0">
          <p v-if="a.accepted" class="small fw-medium mb-2">Accepted answer</p>
          <p class="mb-3" style="line-height: 1.6">{{ a.body }}</p>
          <div class="d-flex align-items-center gap-2 small fg-3">
            <Avatar><AvatarFallback>{{ a.initials }}</AvatarFallback></Avatar>
            {{ a.author }}
          </div>
        </div>
      </li>
    </ul>
  </main>
</template>
