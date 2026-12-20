<script setup lang="ts">
import { computed, ref } from "vue";
import { ExternalLink, Search } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const corpus = [
  {
    id: "s1",
    title: "Cascade layers in Bootstrap 6",
    url: "blog.getbootstrap.com/layers",
    snippet: "Custom sits above components. Keep product CSS in the custom layer.",
  },
  {
    id: "s2",
    title: "Bridge tokens after Bootstrap",
    url: "docs/customize/tokens",
    snippet: "Unlayered :root mapping beats layered Bootstrap defaults.",
  },
  {
    id: "s3",
    title: "Form control renames",
    url: "docs/forms/overview",
    snippet: ".form-check becomes .check and .radio. Switches use .switch.",
  },
  {
    id: "s4",
    title: "Responsive utility prefix",
    url: "docs/utilities",
    snippet: "Use md:d-flex instead of d-md-flex.",
  },
];

const query = ref("bootstrap 6 tokens bridge");
const committed = ref("bootstrap 6 tokens bridge");

const results = computed(() => {
  const terms = committed.value.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return corpus;
  return corpus.filter((item) =>
    terms.some(
      (term) =>
        item.title.toLowerCase().includes(term) ||
        item.snippet.toLowerCase().includes(term) ||
        item.url.toLowerCase().includes(term),
    ),
  );
});

const answer = computed(() =>
  results.value.length === 0
    ? "No sources matched. Try a shorter query."
    : `Bootstrap 6 keeps product styles in @layer custom. Map shadcn colors onto --bs-* in an unlayered bridge loaded after Bootstrap, then verify light and dark. Related hits: ${results.value
        .slice(0, 3)
        .map((item) => item.title)
        .join("; ")}.`,
);

function onSubmit() {
  committed.value = query.value.trim();
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 48rem">
    <header class="mb-5">
      <p class="small fg-3 mb-1">Search</p>
      <h1 class="h2 mb-3" style="letter-spacing: -0.04em">AI search</h1>
      <form class="d-flex gap-2" @submit.prevent="onSubmit">
        <label for="ai-15-q" class="visually-hidden">Search query</label>
        <div class="position-relative flex-grow-1">
          <Search
            :size="16"
            aria-hidden="true"
            class="fg-3 position-absolute"
            style="inset-inline-start: 0.85rem; top: 50%; transform: translateY(-50%)"
          />
          <Input id="ai-15-q" v-model="query" placeholder="Ask or search the docs..." class="ps-7" />
        </div>
        <Button type="submit">Search</Button>
      </form>
    </header>

    <section class="border p-4 mb-5" style="border-radius: var(--radius)" aria-live="polite">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <h2 class="h5 mb-0">Answer</h2>
        <Badge variant="outline">AI generated</Badge>
      </div>
      <p class="mb-0" style="line-height: 1.7">{{ answer }}</p>
    </section>

    <section>
      <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
        <h2 class="h6 mb-0">Sources</h2>
        <span class="small fg-3" style="font-variant-numeric: tabular-nums">
          {{ results.length }} result{{ results.length === 1 ? "" : "s" }}
        </span>
      </div>
      <Separator class="mb-3" />
      <p v-if="results.length === 0" class="fg-3 mb-0" role="status">No sources for "{{ committed }}".</p>
      <ol v-else class="list-unstyled d-flex flex-column gap-3 mb-0">
        <li v-for="(item, index) in results" :key="item.id" class="d-flex flex-column gap-1">
          <div class="d-flex align-items-start justify-content-between gap-3">
            <div>
              <p class="mb-1 fw-medium">
                <span class="fg-3 me-2" style="font-variant-numeric: tabular-nums">{{ index + 1 }}.</span>{{ item.title }}
              </p>
              <p class="small fg-3 mb-1">{{ item.url }}</p>
              <p class="mb-0">{{ item.snippet }}</p>
            </div>
            <Button
              as="a"
              type="button"
              size="icon-sm"
              variant="ghost"
              :href="`https://${item.url}`"
              :aria-label="`Open ${item.title}`"
            >
              <ExternalLink :size="14" aria-hidden="true" />
            </Button>
          </div>
          <Separator v-if="index < results.length - 1" class="mt-3" />
        </li>
      </ol>
    </section>
  </main>
</template>
