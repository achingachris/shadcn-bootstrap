<script setup lang="ts">
import { computed, ref } from "vue";
import { RotateCcw } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

const revisions = [
  { id: "v14", time: "Today, 14:02", author: "Amara Osei", summary: "Tightened webhook retry backoff to exponential 5m cap.", current: true, changes: ["Updated retry schedule", "Added dead-letter alert"] },
  { id: "v13", time: "Yesterday, 18:15", author: "Noah Kim", summary: "Added EU regional endpoint documentation.", current: false, changes: ["Documented eu-west base URL", "Fixed curl example headers"] },
  { id: "v12", time: "Apr 29, 11:40", author: "Priya Nair", summary: "Bumped API version header to 2026-04-01.", current: false, changes: ["Updated default header", "Deprecated v1 pagination cursor"] },
];

const selectedId = ref("v13");
const restored = ref<string | null>(null);
const selected = computed(() => revisions.find((r) => r.id === selectedId.value) ?? revisions[0]);

function select(id: string) {
  selectedId.value = id;
  restored.value = null;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 66rem">
    <header>
      <p class="fg-3 small mb-1">API Policy Document</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Version history</h1>
    </header>

    <Row class="g-4">
      <Col :md="5">
        <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
          <li v-for="(rev, idx) in revisions" :key="rev.id" :class="idx > 0 ? 'border-top' : ''">
            <button
              type="button"
              :class="`w-100 text-start border-0 p-3 d-flex flex-column gap-1 ${selectedId === rev.id ? 'bg-1' : 'bg-transparent'}`"
              style="cursor: pointer"
              @click="select(rev.id)"
            >
              <div class="d-flex align-items-center justify-content-between gap-2">
                <span class="font-monospace small fw-semibold">{{ rev.id }}</span>
                <Badge v-if="rev.current" variant="secondary">Current</Badge>
                <span v-else class="fg-3 small">{{ rev.time }}</span>
              </div>
              <span class="small fw-medium">{{ rev.author }}</span>
              <span class="fg-3 small text-truncate">{{ rev.summary }}</span>
            </button>
          </li>
        </ul>
      </Col>

      <Col :md="7">
        <section class="border p-4 h-100 d-flex flex-column justify-content-between gap-4" style="border-radius: var(--radius)">
          <div>
            <div class="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
              <h2 class="h5 font-monospace mb-0">Revision {{ selected.id }}</h2>
              <span class="fg-3 small">{{ selected.time }}</span>
            </div>
            <p class="small mb-3">{{ selected.summary }}</p>
            <p class="fg-3 small fw-medium mb-2">Changes in this revision</p>
            <ul class="small fg-3 mb-0 ps-3">
              <li v-for="c in selected.changes" :key="c">{{ c }}</li>
            </ul>
          </div>

          <div class="d-flex align-items-center justify-content-between border-top pt-3">
            <span class="fg-3 small" aria-live="polite">
              {{ restored ? `Restored ${restored} as a new draft.` : `Authored by ${selected.author}` }}
            </span>
            <Button type="button" size="sm" variant="outline" :disabled="selected.current" @click="restored = selected.id">
              <RotateCcw :size="13" aria-hidden="true" />
              Restore {{ selected.id }}
            </Button>
          </div>
        </section>
      </Col>
    </Row>
  </main>
</template>
