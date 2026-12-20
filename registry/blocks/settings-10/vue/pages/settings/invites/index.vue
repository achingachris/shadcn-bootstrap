<script setup lang="ts">
import { ref } from "vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Invite = { id: string; email: string; role: string; sent: string };

const seed: Invite[] = [
  { id: "1", email: "jordan@acme.io", role: "Editor", sent: "2 days ago" },
  { id: "2", email: "sam@kestrel.lab", role: "Viewer", sent: "5 days ago" },
  { id: "3", email: "lee@harbor.grid", role: "Admin", sent: "1 week ago" },
];

const pending = ref(seed);
const email = ref("");
const role = ref("editor");
const status = ref("");

function sendInvite() {
  const trimmed = email.value.trim().toLowerCase();
  if (!trimmed) return;
  pending.value = [
    { id: String(Date.now()), email: trimmed, role: role.value[0].toUpperCase() + role.value.slice(1), sent: "Just now" },
    ...pending.value,
  ];
  email.value = "";
  status.value = `Invite sent to ${trimmed}.`;
}

function revoke(id: string) {
  pending.value = pending.value.filter((item) => item.id !== id);
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 42rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Invite members</h1>
      <p class="fg-3 mb-0">Send an email invite with a starting role. Pending invites expire in 14 days.</p>
    </header>

    <form class="d-flex flex-column gap-4" @submit.prevent="sendInvite">
      <FieldGroup>
        <Row class="g-3 align-items-end">
          <Col :span="12" :md="7">
            <Field>
              <FieldLabel for="invite-email">Email address</FieldLabel>
              <Input
                id="invite-email"
                v-model="email"
                type="email"
                required
                placeholder="name@company.com"
                autocomplete="email"
              />
            </Field>
          </Col>
          <Col :span="12" :md="5">
            <Field>
              <FieldLabel id="invite-role-label">Role</FieldLabel>
              <Select v-model="role">
                <SelectTrigger aria-labelledby="invite-role-label">
                  <SelectValue placeholder="Choose a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="editor">Editor</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </Col>
        </Row>
      </FieldGroup>
      <div class="d-flex align-items-center gap-3">
        <Button type="submit">Send invite</Button>
        <span v-if="status" role="status" class="fg-3 small">{{ status }}</span>
      </div>
    </form>

    <section class="d-flex flex-column gap-3">
      <div class="d-flex align-items-center justify-content-between gap-2">
        <h2 class="h4 mb-0">Pending invites</h2>
        <Badge variant="secondary">{{ pending.length }}</Badge>
      </div>
      <p v-if="pending.length === 0" class="fg-3 small mb-0 border-top pt-4">No pending invites.</p>
      <ul v-else class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
        <li
          v-for="(invite, index) in pending"
          :key="invite.id"
          :class="['px-4 py-3 d-flex flex-wrap align-items-center justify-content-between gap-3', { 'border-top': index > 0 }]"
        >
          <div>
            <span class="fw-medium small d-block">{{ invite.email }}</span>
            <span class="fg-3 small">{{ invite.role }} · Sent {{ invite.sent }}</span>
          </div>
          <div class="d-flex gap-2">
            <Button type="button" size="sm" variant="outline">Resend</Button>
            <Button type="button" size="sm" variant="ghost" @click="revoke(invite.id)">Revoke</Button>
          </div>
        </li>
      </ul>
    </section>
  </main>
</template>
