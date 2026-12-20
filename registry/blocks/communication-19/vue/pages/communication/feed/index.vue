<script setup lang="ts">
import { ref } from "vue";
import { Heart, MessageCircle, Repeat2 } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).

const seed = [
  { id: "1", name: "Mei Lin", initials: "ML", time: "12m", body: "Pricing sheet signed off. Shipping the EU tooltip next." },
  { id: "2", name: "Samir Rahman", initials: "SR", time: "1h", body: "Frankfurt cluster is live in staging. Ready for a smoke test." },
  { id: "3", name: "Jon Park", initials: "JP", time: "3h", body: "Drafted the alpha.2 rename checklist for the docs team." },
];

const trending = ["Bootstrap 6 layers", "Chart CSS patterns", "Block design brief"];

const draft = ref("");
const posts = ref([...seed]);

function submit() {
  if (!draft.value.trim()) return;
  posts.value = [{ id: String(Date.now()), name: "You", initials: "YA", time: "now", body: draft.value.trim() }, ...posts.value];
  draft.value = "";
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 64rem">
    <Row :gutter="5">
      <Col :span="12" :lg="8" class="d-flex flex-column gap-4">
        <form class="border p-3 d-flex gap-3" style="border-radius: var(--radius)" @submit.prevent="submit">
          <Avatar><AvatarFallback>YA</AvatarFallback></Avatar>
          <div class="flex-grow-1 d-flex flex-column gap-2">
            <label for="feed-compose" class="visually-hidden">Compose post</label>
            <Textarea id="feed-compose" v-model="draft" :rows="3" placeholder="Share an update" />
            <Button type="submit" class="align-self-end" size="sm" :disabled="!draft.trim()">Post</Button>
          </div>
        </form>

        <ul class="list-unstyled mb-0 d-flex flex-column gap-3">
          <li v-for="p in posts" :key="p.id">
            <Card>
              <CardHeader class="d-flex flex-row align-items-center gap-3 pb-2">
                <Avatar><AvatarFallback>{{ p.initials }}</AvatarFallback></Avatar>
                <div>
                  <p class="mb-0 fw-medium">{{ p.name }}</p>
                  <p class="mb-0 fg-3 small">{{ p.time }}</p>
                </div>
              </CardHeader>
              <CardContent>
                <p class="mb-3" style="line-height: 1.55">{{ p.body }}</p>
                <div class="d-flex gap-2">
                  <Button type="button" size="sm" variant="ghost" aria-label="Like"><Heart :size="14" /></Button>
                  <Button type="button" size="sm" variant="ghost" aria-label="Reply"><MessageCircle :size="14" /></Button>
                  <Button type="button" size="sm" variant="ghost" aria-label="Repost"><Repeat2 :size="14" /></Button>
                </div>
              </CardContent>
            </Card>
          </li>
        </ul>
      </Col>
      <Col :span="12" :lg="4" :class="$style.side">
        <aside class="border p-3 d-flex flex-column gap-3" style="border-radius: var(--radius)" aria-label="Side column">
          <h2 class="h6 mb-0">Trending</h2>
          <Separator />
          <ul class="list-unstyled mb-0 d-flex flex-column gap-2">
            <li v-for="t in trending" :key="t">
              <a href="#" class="text-decoration-none">{{ t }}</a>
            </li>
          </ul>
          <Separator />
          <p class="fg-3 small mb-0">Suggestions refresh every hour.</p>
        </aside>
      </Col>
    </Row>
  </main>
</template>

<style module>
/* On narrow screens the side column comes first, above the feed. */
@layer custom {
  @media (max-width: 991.98px) {
    .side {
      order: -1;
    }
  }
}
</style>
