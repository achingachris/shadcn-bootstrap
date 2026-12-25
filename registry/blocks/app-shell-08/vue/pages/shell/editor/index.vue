<script setup lang="ts">
import { computed, ref } from "vue";
import { ArrowLeft, Check, Eye, Save, Share2 } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const title = ref("Q3 Launch Brief: Guest Review Links");
const body = ref(
  "Problem\nExternal clients need to review one project brief without creating a full workspace account.\n\nProposal\nIssue a signed link scoped to a single brief with an optional 14-day expiry. Reviewers leave inline comments with their name and email, and owners can revoke the link in one click.",
);
const preview = ref(false);
const saved = ref(true);

const words = computed(() => (body.value.trim() ? body.value.trim().split(/\s+/).length : 0));
</script>

<template>
  <div class="min-vh-100 d-flex flex-column bg-body">
    <header class="px-4 py-3 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
      <div class="d-flex align-items-center gap-3">
        <Button type="button" variant="ghost" size="icon" aria-label="Back to projects">
          <ArrowLeft :size="16" aria-hidden="true" />
        </Button>
        <div class="d-flex align-items-center gap-2">
          <span class="small fw-medium">Northwind / Briefs</span>
          <Badge variant="outline">{{ saved ? "Saved" : "Unsaved changes" }}</Badge>
        </div>
      </div>

      <div class="d-flex align-items-center gap-2">
        <Button type="button" variant="outline" size="sm" @click="preview = !preview">
          <Eye :size="14" aria-hidden="true" />
          {{ preview ? "Edit" : "Preview" }}
        </Button>
        <Button type="button" variant="outline" size="sm" @click="saved = true">
          <Check v-if="saved" :size="14" aria-hidden="true" />
          <Save v-else :size="14" aria-hidden="true" />
          {{ saved ? "Saved" : "Save" }}
        </Button>
        <Button type="button" size="sm">
          <Share2 :size="14" aria-hidden="true" />
          Publish
        </Button>
      </div>
    </header>

    <main class="flex-grow-1 px-4 md:px-7 py-7 mx-auto w-100" style="max-width: 46rem">
      <article v-if="preview" class="d-flex flex-column gap-4">
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">{{ title }}</h1>
        <div style="white-space: pre-line; line-height: 1.75">{{ body }}</div>
      </article>
      <div v-else class="d-flex flex-column gap-4">
        <Input
          v-model="title"
          aria-label="Document title"
          class="border-0 shadow-none px-0 fw-semibold"
          style="font-size: clamp(1.75rem, 3.5vw, 2.25rem); letter-spacing: -0.04em"
          @update:model-value="saved = false"
        />
        <Textarea
          v-model="body"
          aria-label="Document body"
          :rows="12"
          class="border-0 shadow-none px-0"
          style="font-size: 1.0625rem; line-height: 1.7"
          @update:model-value="saved = false"
        />
      </div>
    </main>

    <footer class="px-4 py-2 border-top d-flex flex-wrap align-items-center justify-content-between gap-2 fg-3 small">
      <span style="font-variant-numeric: tabular-nums">{{ words }} words · ~1 min read</span>
      <span>Markdown supported</span>
    </footer>
  </div>
</template>
