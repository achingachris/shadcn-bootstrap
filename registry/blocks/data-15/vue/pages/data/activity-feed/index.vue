<script setup lang="ts">
import { ref } from "vue";
import { Send } from "@lucide/vue";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const seed = [
  { id: "c1", author: "Amara Osei", initials: "AO", time: "12m ago", text: "Verified contrast on both light and dark themes. Ready to merge after CI passes." },
  { id: "c2", author: "Noah Kim", initials: "NK", time: "5m ago", text: "Trimmed 2px off the compact table row height so 12 rows fit without scrolling on 1440px." },
];

const comments = ref(seed);
const draft = ref("");

const submit = () => {
  const text = draft.value.trim();
  if (!text) return;
  comments.value = [...comments.value, { id: `c-${Date.now()}`, author: "You", initials: "YO", time: "Just now", text }];
  draft.value = "";
};
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 46rem">
    <header class="border-bottom pb-3">
      <p class="fg-3 small mb-1">PR #482 · Token bridge</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Activity feed</h1>
    </header>

    <ol class="list-unstyled mb-0 d-flex flex-column gap-4">
      <li v-for="comment in comments" :key="comment.id" class="d-flex gap-3">
        <Avatar>
          <AvatarFallback>{{ comment.initials }}</AvatarFallback>
        </Avatar>
        <div class="flex-fill border p-3" style="border-radius: var(--radius)">
          <div class="d-flex align-items-center justify-content-between gap-2 mb-1 small">
            <span class="fw-medium">{{ comment.author }}</span>
            <span class="fg-3">{{ comment.time }}</span>
          </div>
          <p class="small mb-0" style="line-height: 1.55">{{ comment.text }}</p>
        </div>
      </li>
    </ol>

    <form class="border-top pt-4 d-flex flex-column gap-2" @submit.prevent="submit">
      <Textarea
        v-model="draft"
        :rows="3"
        placeholder="Add a comment to this review..."
        aria-label="Add a comment"
      />
      <div class="d-flex justify-content-end">
        <Button type="submit" size="sm">
          <Send :size="13" aria-hidden="true" />
          Post comment
        </Button>
      </div>
    </form>
  </main>
</template>
