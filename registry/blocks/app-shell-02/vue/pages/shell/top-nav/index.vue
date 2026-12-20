<script setup lang="ts">
import { ref } from "vue";
import { Bell, Plus, Search } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

const sections = ["Overview", "Deployments", "Analytics", "Logs", "Settings"];

const deployments = [
  { id: "dpl_84a1", branch: "main", commit: "feat(billing): annual invoice export", state: "Ready", duration: "42s" },
  { id: "dpl_84a0", branch: "feat/guests", commit: "fix(auth): extend passkey timeout", state: "Building", duration: "19s" },
  { id: "dpl_849f", branch: "main", commit: "chore(docs): update API rate table", state: "Ready", duration: "38s" },
];

const stats = [
  ["Success rate", "99.4%", "Last 30 days"],
  ["Median build", "41s", "Down 6s this week"],
  ["Active previews", "08", "3 awaiting review"],
];

const section = ref("Deployments");
</script>

<template>
  <div class="min-vh-100 d-flex flex-column bg-body">
    <header class="border-bottom px-4 md:px-7 py-3">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div class="d-flex align-items-center gap-3">
          <span class="fw-semibold">Acme</span>
          <span class="fg-3">/</span>
          <span class="small fw-medium">northwind-web</span>
          <Badge variant="outline">Production</Badge>
        </div>
        <div class="d-flex align-items-center gap-2">
          <div class="d-none sm:d-flex align-items-center gap-2 border px-2" style="border-radius: var(--radius)">
            <Search :size="14" class="fg-3" aria-hidden="true" />
            <Input
              aria-label="Search deployments"
              placeholder="Jump to..."
              class="border-0 shadow-none form-control-sm"
              style="width: 11rem"
            />
          </div>
          <Button type="button" variant="ghost" size="icon" aria-label="Notifications">
            <Bell :size="16" aria-hidden="true" />
          </Button>
          <Avatar size="sm">
            <AvatarFallback>AO</AvatarFallback>
          </Avatar>
        </div>
      </div>

      <nav aria-label="Project sections" class="d-flex flex-wrap gap-1 mt-3">
        <button
          v-for="item in sections"
          :key="item"
          type="button"
          :aria-current="section === item ? 'page' : undefined"
          class="btn btn-text btn-sm"
          :style="
            section === item
              ? { borderBottom: '2px solid var(--foreground)', borderRadius: 0, fontWeight: 600 }
              : { borderBottom: '2px solid transparent', borderRadius: 0 }
          "
          @click="section = item"
        >
          {{ item }}
        </button>
      </nav>
    </header>

    <main class="px-4 md:px-7 py-6 flex-grow-1 mx-auto w-100" style="max-width: 70rem">
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
        <div>
          <p class="fg-3 small mb-1">northwind-web</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">{{ section }}</h1>
        </div>
        <Button type="button" size="sm">
          <Plus :size="14" aria-hidden="true" />
          Trigger deploy
        </Button>
      </div>

      <Row :gutter="4" class="mb-5">
        <Col v-for="[label, value, note] in stats" :key="label" :span="12" :md="4">
          <div class="border-top pt-3">
            <p class="fg-3 small mb-1">{{ label }}</p>
            <p class="h3 mb-1" style="font-variant-numeric: tabular-nums; letter-spacing: -0.04em">{{ value }}</p>
            <p class="fg-3 small mb-0">{{ note }}</p>
          </div>
        </Col>
      </Row>

      <ul class="list-unstyled mb-0">
        <li
          v-for="d in deployments"
          :key="d.id"
          class="border-top py-3 d-flex flex-wrap align-items-center justify-content-between gap-3"
        >
          <div>
            <p class="mb-0 fw-medium">{{ d.commit }}</p>
            <p class="fg-3 small mb-0 font-monospace">{{ d.id }} · {{ d.branch }}</p>
          </div>
          <div class="d-flex align-items-center gap-3">
            <Badge :variant="d.state === 'Ready' ? 'default' : 'secondary'">{{ d.state }}</Badge>
            <span class="fg-3 small font-monospace">{{ d.duration }}</span>
          </div>
        </li>
      </ul>
    </main>
  </div>
</template>
