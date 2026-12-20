<script setup lang="ts">
import { ref } from "vue";
import { GitBranch, Hash, Mail, MessageSquare } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

type Integration = {
  id: string;
  name: string;
  description: string;
  icon: typeof Hash;
  connected: boolean;
  detail?: string;
};

const seed: Integration[] = [
  {
    id: "slack",
    name: "Slack",
    description: "Post approvals and digests to a channel.",
    icon: Hash,
    connected: true,
    detail: "#product-updates",
  },
  {
    id: "github",
    name: "GitHub",
    description: "Sync pull request status to briefs.",
    icon: GitBranch,
    connected: true,
    detail: "northwind/app",
  },
  {
    id: "linear",
    name: "Linear",
    description: "Create issues from review comments.",
    icon: MessageSquare,
    connected: false,
  },
  {
    id: "resend",
    name: "Resend",
    description: "Send transactional email from automations.",
    icon: Mail,
    connected: false,
  },
];

const apps = ref(seed);

function toggle(id: string) {
  apps.value = apps.value.map((app) =>
    app.id === id
      ? {
          ...app,
          connected: !app.connected,
          detail: !app.connected ? "Connected just now" : undefined,
        }
      : app,
  );
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 52rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Integrations</h1>
      <p class="fg-3 mb-0">Connect apps your workspace uses every day.</p>
    </header>

    <Row :gutter="3">
      <Col v-for="app in apps" :key="app.id" :span="12" :md="6">
        <article class="border p-4 h-100 d-flex flex-column gap-3" style="border-radius: var(--radius)">
          <div class="d-flex align-items-start justify-content-between gap-3">
            <div class="d-flex align-items-center gap-3">
              <div
                class="d-flex align-items-center justify-content-center border"
                style="width: 2.5rem; height: 2.5rem; border-radius: var(--radius)"
              >
                <component :is="app.icon" :size="16" aria-hidden="true" />
              </div>
              <div>
                <h2 class="h6 mb-0">{{ app.name }}</h2>
                <Badge v-if="app.connected" variant="secondary">Connected</Badge>
              </div>
            </div>
          </div>
          <p class="fg-3 small mb-0 flex-grow-1">{{ app.description }}</p>
          <p v-if="app.connected && app.detail" class="small mb-0 font-monospace">{{ app.detail }}</p>
          <div class="d-flex flex-wrap gap-2">
            <template v-if="app.connected">
              <Button type="button" size="sm" variant="outline">Manage</Button>
              <Button type="button" size="sm" variant="ghost" @click="toggle(app.id)">Disconnect</Button>
            </template>
            <Button v-else type="button" size="sm" @click="toggle(app.id)">Connect</Button>
          </div>
        </article>
      </Col>
    </Row>
  </main>
</template>
