<script setup lang="ts">
import { ref } from "vue";
import { CircleCheck, MailCheck } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).

const email = ref("amina@northwind.com");
const draft = ref("amina@northwind.com");
const editing = ref(false);
const verified = ref(false);
const notice = ref<string | null>(null);

function onSubmit() {
  email.value = draft.value;
  editing.value = false;
  notice.value = `Updated address and sent a new confirmation to ${draft.value}.`;
}

function startEditing() {
  draft.value = email.value;
  editing.value = true;
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
    <div class="w-100" style="max-width: 52rem">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
        <div class="d-flex align-items-center gap-2">
          <span class="fw-semibold">Acme</span>
          <span class="fg-3">/</span>
          <span class="fg-3 small">Email verification</span>
        </div>
        <Badge :variant="verified ? 'default' : 'outline'">{{ verified ? "Verified" : "Pending confirmation" }}</Badge>
      </div>

      <Row :gutter="6" class="align-items-start">
        <Col :span="12" :lg="6">
          <div class="d-flex flex-column gap-3">
            <CircleCheck v-if="verified" :size="24" aria-hidden="true" />
            <MailCheck v-else :size="24" aria-hidden="true" />
            <h1 class="mb-0" style="font-size: clamp(2rem, 4vw, 2.75rem); letter-spacing: -0.04em; line-height: 1.05">
              {{ verified ? "Your address is confirmed." : "Confirm your email address." }}
            </h1>
            <p class="fg-3 mb-0" style="line-height: 1.55">
              {{
                verified
                  ? `${email} is now verified. You can invite teammates, receive review alerts, and manage billing.`
                  : `We sent a confirmation link to ${email}. Confirming your address keeps account recovery and workspace invites secure.`
              }}
            </p>
            <ul class="d-flex flex-column gap-2 list-unstyled border-top pt-3 mb-0 small fg-3">
              <li>01 · Receive notifications when reviews need sign-off</li>
              <li>02 · Invite collaborators to shared projects</li>
              <li>03 · Recover access if you lose a device</li>
            </ul>
          </div>
        </Col>

        <Col :span="12" :lg="6">
          <div class="border-top pt-4 d-flex flex-column gap-4">
            <div v-if="verified" class="d-flex flex-column gap-3">
              <p class="mb-0 fw-medium">Everything is ready.</p>
              <div class="d-flex flex-wrap gap-2">
                <Button as="a" href="#">Go to workspace</Button>
                <Button type="button" variant="ghost" @click="verified = false">Reset preview</Button>
              </div>
            </div>
            <form v-else-if="editing" @submit.prevent="onSubmit">
              <FieldGroup>
                <Field>
                  <FieldLabel for="verify-email-input">New email address</FieldLabel>
                  <Input id="verify-email-input" v-model="draft" type="email" autocomplete="email" required />
                </Field>
                <div class="d-flex flex-wrap gap-2">
                  <Button type="submit">Update and resend</Button>
                  <Button type="button" variant="outline" @click="editing = false">Cancel</Button>
                </div>
              </FieldGroup>
            </form>
            <template v-else>
              <div class="d-flex flex-column gap-1">
                <span class="fg-3 small">Sent to</span>
                <span class="font-monospace fw-medium">{{ email }}</span>
              </div>
              <div class="d-flex flex-wrap gap-2">
                <Button type="button" @click="notice = `Sent another verification link to ${email}.`">
                  Resend verification email
                </Button>
                <Button type="button" variant="outline" @click="startEditing">Change email</Button>
              </div>
              <p v-if="notice" role="status" class="fg-3 small mb-0">{{ notice }}</p>
              <div class="border-top pt-3 d-flex align-items-center justify-content-between gap-2">
                <span class="fg-3 small">Already clicked the link?</span>
                <Button type="button" variant="ghost" size="sm" @click="verified = true">Check status</Button>
              </div>
            </template>
          </div>
        </Col>
      </Row>
    </div>
  </main>
</template>
