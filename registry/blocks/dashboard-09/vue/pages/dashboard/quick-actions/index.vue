<script setup lang="ts">
import { ref } from "vue";
import { Download, FileText, Key, Plus, Shield, Users } from "@lucide/vue";
import { Col, Row } from "@/components/ui/grid";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

const actions = [
  { id: "project", title: "New project", note: "Scaffold a blank workspace brief", keys: ["N", "P"], icon: Plus },
  { id: "invite", title: "Invite member", note: "Send role-scoped email invites", keys: ["I"], icon: Users },
  { id: "key", title: "Generate API key", note: "Mint a short-lived token", keys: ["G", "K"], icon: Key },
  { id: "report", title: "Export weekly report", note: "Download CSV or PDF summary", keys: ["E"], icon: Download },
  { id: "policy", title: "Audit permissions", note: "Review active SSO and SCIM roles", keys: ["A"], icon: Shield },
  { id: "doc", title: "Draft release notes", note: "Open the markdown changelog editor", keys: ["R"], icon: FileText },
];

const lastTriggered = ref<string | null>(null);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 66rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
      <div>
        <p class="fg-3 small mb-1">Workspace shortcuts</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Quick actions</h1>
      </div>
      <span v-if="lastTriggered" class="fg-3 small" aria-live="polite">
        Opened: <strong class="fg-body">{{ lastTriggered }}</strong>
      </span>
    </header>

    <Row class="g-3">
      <Col v-for="action in actions" :key="action.id" :sm="6" :lg="4">
        <button
          type="button"
          class="w-100 h-100 text-start border bg-body p-4 d-flex flex-column justify-content-between gap-4"
          style="border-radius: var(--radius); cursor: pointer"
          @click="lastTriggered = action.title"
        >
          <div class="d-flex align-items-center justify-content-between gap-2 w-100">
            <span
              class="d-inline-flex align-items-center justify-content-center border bg-1"
              style="width: 2rem; height: 2rem; border-radius: var(--radius)"
            >
              <component :is="action.icon" :size="15" aria-hidden="true" />
            </span>
            <KbdGroup>
              <Kbd v-for="key in action.keys" :key="key">{{ key }}</Kbd>
            </KbdGroup>
          </div>
          <div>
            <span class="fw-medium d-block mb-1">{{ action.title }}</span>
            <span class="fg-3 small d-block">{{ action.note }}</span>
          </div>
        </button>
      </Col>
    </Row>
  </main>
</template>
