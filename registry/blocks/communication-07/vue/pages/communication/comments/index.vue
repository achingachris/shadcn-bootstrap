<script setup lang="ts">
import { computed, ref } from "vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

type Comment = {
  id: string;
  author: string;
  initials: string;
  body: string;
  time: string;
  createdAt: number;
  replies?: Comment[];
};

const seed: Comment[] = [
  {
    id: "c1",
    author: "Elena Voss",
    initials: "EV",
    body: "The hierarchy on the first viewport is clearer after dropping the stat strip.",
    time: "2h",
    createdAt: 3,
    replies: [
      {
        id: "c1a",
        author: "Jon Park",
        initials: "JP",
        body: "Agreed. Should we keep the motion on the CTA only?",
        time: "1h",
        createdAt: 2,
      },
    ],
  },
  {
    id: "c2",
    author: "Mei Lin",
    initials: "ML",
    body: "Dark mode contrast on the inverted band needs a pass.",
    time: "45m",
    createdAt: 1,
  },
];

const sort = ref<"newest" | "oldest">("newest");
const comments = ref<Comment[]>(seed);
const draft = ref("");
const replyTo = ref<string | null>(null);
const replyDraft = ref("");

const ordered = computed(() => {
  const copy = [...comments.value];
  copy.sort((a, b) => (sort.value === "newest" ? b.createdAt - a.createdAt : a.createdAt - b.createdAt));
  return copy;
});

function post() {
  if (!draft.value.trim()) return;
  comments.value = [
    { id: `c${Date.now()}`, author: "You", initials: "YA", body: draft.value.trim(), time: "now", createdAt: Date.now() },
    ...comments.value,
  ];
  draft.value = "";
}

function reply(id: string) {
  if (!replyDraft.value.trim()) return;
  const body = replyDraft.value.trim();
  comments.value = comments.value.map((item) =>
    item.id === id
      ? {
          ...item,
          replies: [
            ...(item.replies ?? []),
            { id: `r${Date.now()}`, author: "You", initials: "YA", body, time: "now", createdAt: Date.now() },
          ],
        }
      : item,
  );
  replyDraft.value = "";
  replyTo.value = null;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 40rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">{{ comments.length + 1 }} comments</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Discussion</h1>
      </div>
      <div class="d-flex gap-2" role="group" aria-label="Sort comments">
        <Button type="button" size="sm" :variant="sort === 'newest' ? 'default' : 'outline'" @click="sort = 'newest'">Newest</Button>
        <Button type="button" size="sm" :variant="sort === 'oldest' ? 'default' : 'outline'" @click="sort = 'oldest'">Oldest</Button>
      </div>
    </header>

    <form class="d-flex flex-column gap-2" @submit.prevent="post">
      <label for="new-comment" class="small fw-medium">Add a comment</label>
      <Textarea id="new-comment" v-model="draft" :rows="3" />
      <Button type="submit" class="align-self-start" :disabled="!draft.trim()">Post</Button>
    </form>

    <Separator />

    <ul class="list-unstyled d-flex flex-column gap-4 mb-0">
      <li v-for="c in ordered" :key="c.id">
        <div class="d-flex gap-3">
          <Avatar><AvatarFallback>{{ c.initials }}</AvatarFallback></Avatar>
          <div class="min-w-0 flex-grow-1">
            <div class="d-flex gap-2 align-items-baseline mb-1">
              <span class="fw-medium">{{ c.author }}</span>
              <span class="fg-3 small">{{ c.time }}</span>
            </div>
            <p class="mb-2" style="line-height: 1.55">{{ c.body }}</p>
            <Button type="button" variant="ghost" size="sm" @click="replyTo = c.id">Reply</Button>
            <form v-if="replyTo === c.id" class="mt-2 d-flex flex-column gap-2" @submit.prevent="reply(c.id)">
              <label :for="`reply-${c.id}`" class="visually-hidden">Reply to {{ c.author }}</label>
              <Textarea :id="`reply-${c.id}`" v-model="replyDraft" :rows="2" />
              <div class="d-flex gap-2">
                <Button type="submit" size="sm" :disabled="!replyDraft.trim()">Reply</Button>
                <Button type="button" size="sm" variant="ghost" @click="replyTo = null">Cancel</Button>
              </div>
            </form>
            <ul v-if="c.replies?.length" class="list-unstyled mt-3 ms-3 ps-3 border-start d-flex flex-column gap-3 mb-0">
              <li v-for="r in c.replies" :key="r.id" class="d-flex gap-3">
                <Avatar><AvatarFallback>{{ r.initials }}</AvatarFallback></Avatar>
                <div>
                  <div class="d-flex gap-2 align-items-baseline mb-1">
                    <span class="fw-medium">{{ r.author }}</span>
                    <span class="fg-3 small">{{ r.time }}</span>
                  </div>
                  <p class="mb-0" style="line-height: 1.55">{{ r.body }}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </li>
    </ul>
  </main>
</template>
