<script setup lang="ts">
import { ref } from "vue";
import { Megaphone } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Textarea } from "@/components/ui/textarea";

interface Update {
  id: string;
  time: string;
  status: string;
  body: string;
}

const seed: Update[] = [
  {
    id: "u1",
    time: "14:42",
    status: "Investigating",
    body: "Elevated error rates on the docs CDN. Engineering is checking the latest deploy.",
  },
  {
    id: "u2",
    time: "14:55",
    status: "Identified",
    body: "Root cause is a bad edge cache key after the 0.0.6 docs build. Rollback started.",
  },
  {
    id: "u3",
    time: "15:08",
    status: "Monitoring",
    body: "Rollback complete. Traffic is recovering. Watching error budget for 30 minutes.",
  },
];

const updates = ref<Update[]>(seed);
const draft = ref("");
const severity = ref("SEV-2");

function postUpdate() {
  const body = draft.value.trim();
  if (!body) return;
  const now = new Date();
  const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  updates.value = [{ id: `u${Date.now()}`, time, status: "Update", body }, ...updates.value];
  draft.value = "";
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 72rem">
    <header class="d-flex flex-wrap align-items-start justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">INC-204 · Open</p>
        <h1 class="h2 mb-2" style="letter-spacing: -0.04em">Docs CDN elevated errors</h1>
        <div class="d-flex flex-wrap gap-2">
          <Badge variant="destructive">{{ severity }}</Badge>
          <Badge variant="outline">Customer facing</Badge>
          <Badge variant="outline">Started 14:38</Badge>
        </div>
      </div>
      <select v-model="severity" class="form-control" aria-label="Severity" style="width: 8rem">
        <option>SEV-1</option>
        <option>SEV-2</option>
        <option>SEV-3</option>
      </select>
    </header>

    <Row class="g-4">
      <Col :lg="4">
        <aside
          class="p-4 d-flex flex-column gap-3 h-100"
          style="background: var(--foreground); color: var(--background); border-radius: var(--radius)"
        >
          <h2 class="h6 mb-0" style="color: inherit">Impact</h2>
          <p class="small mb-0" style="color: inherit; opacity: 0.85">
            About 18% of docs page loads are failing with 502s in eu-west. npm package installs are unaffected.
          </p>
          <dl class="small mb-0 d-flex flex-column gap-2">
            <div class="d-flex justify-content-between gap-3">
              <dt class="mb-0" style="opacity: 0.7">Affected</dt>
              <dd class="mb-0">Docs site</dd>
            </div>
            <div class="d-flex justify-content-between gap-3">
              <dt class="mb-0" style="opacity: 0.7">Commander</dt>
              <dd class="mb-0">Amara Osei</dd>
            </div>
            <div class="d-flex justify-content-between gap-3">
              <dt class="mb-0" style="opacity: 0.7">Next check</dt>
              <dd class="mb-0">15:30</dd>
            </div>
          </dl>
        </aside>
      </Col>

      <Col :lg="8" class="d-flex flex-column gap-4">
        <form class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)" @submit.prevent="postUpdate">
          <Field>
            <FieldLabel for="incident-update">Post an update</FieldLabel>
            <Textarea
              id="incident-update"
              v-model="draft"
              :rows="3"
              placeholder="What changed since the last update?"
            />
          </Field>
          <div class="d-flex justify-content-end">
            <Button type="submit" size="sm" :disabled="!draft.trim()">
              <Megaphone :size="14" aria-hidden="true" />
              Publish update
            </Button>
          </div>
        </form>

        <section class="d-flex flex-column gap-0">
          <h2 class="h6 mb-3">Timeline</h2>
          <ol class="list-unstyled mb-0">
            <li v-for="(item, idx) in updates" :key="item.id" class="d-flex gap-3">
              <div class="d-flex flex-column align-items-center">
                <span
                  class="border rounded-circle bg-body"
                  style="width: 0.65rem; height: 0.65rem; margin-top: 0.35rem"
                />
                <span v-if="idx < updates.length - 1" class="flex-grow-1 border-start" style="width: 1px" />
              </div>
              <div :class="['pb-4', { 'pb-0': idx === updates.length - 1 }]">
                <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
                  <span class="font-monospace small">{{ item.time }}</span>
                  <Badge variant="outline">{{ item.status }}</Badge>
                </div>
                <p class="small mb-0">{{ item.body }}</p>
              </div>
            </li>
          </ol>
        </section>
      </Col>
    </Row>
  </main>
</template>
