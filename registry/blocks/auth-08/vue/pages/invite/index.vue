<script setup lang="ts">
import { ref } from "vue";
import { Check, UserPlus } from "@lucide/vue";

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const decision = ref<"pending" | "accepted" | "declined">("pending");
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
    <article class="w-100 d-flex flex-column gap-5" style="max-width: 38rem">
      <header class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3">
        <span class="d-inline-flex align-items-center gap-2 small fw-medium">
          <UserPlus :size="15" aria-hidden="true" />
          Workspace invitation
        </span>
        <span class="fg-3 small">Expires in 6 days</span>
      </header>

      <div class="d-flex flex-column gap-3">
        <div class="d-flex align-items-center gap-3">
          <Avatar>
            <AvatarFallback>JK</AvatarFallback>
          </Avatar>
          <div class="small">
            <span class="fw-medium">Jordan Kim</span> <span class="fg-3">invited you to join</span>
          </div>
        </div>

        <h1 class="mb-0" style="font-size: clamp(2.25rem, 5vw, 3.5rem); letter-spacing: -0.045em; line-height: 0.98">
          Northwind / Product
        </h1>
        <p class="fg-3 mb-0" style="max-width: 32rem; line-height: 1.55">
          Review briefs, leave inline decisions, and publish the Friday summary with the core product team.
        </p>
      </div>

      <dl class="d-grid grid-cols-1 sm:grid-cols-3 gap-4 border-top border-bottom py-4 mb-0">
        <div>
          <dt class="fg-3 small fw-normal mb-1">Your role</dt>
          <dd class="mb-0">
            <Badge variant="outline">Editor</Badge>
          </dd>
        </div>
        <div>
          <dt class="fg-3 small fw-normal mb-1">Workspace</dt>
          <dd class="mb-0 font-monospace small">northwind.acme.app</dd>
        </div>
        <div>
          <dt class="fg-3 small fw-normal mb-1">Teammates</dt>
          <dd class="mb-0">
            <AvatarGroup>
              <Avatar size="sm">
                <AvatarFallback>AO</AvatarFallback>
              </Avatar>
              <Avatar size="sm">
                <AvatarFallback>ML</AvatarFallback>
              </Avatar>
              <Avatar size="sm">
                <AvatarFallback>SR</AvatarFallback>
              </Avatar>
              <AvatarGroupCount>+8</AvatarGroupCount>
            </AvatarGroup>
          </dd>
        </div>
      </dl>

      <div v-if="decision === 'pending'" class="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div class="d-flex flex-wrap gap-2">
          <Button type="button" @click="decision = 'accepted'">Accept invitation</Button>
          <Button type="button" variant="outline" @click="decision = 'declined'">Decline</Button>
        </div>
        <p class="fg-3 small mb-0">Signed in as amina@northwind.com</p>
      </div>
      <div
        v-else-if="decision === 'accepted'"
        role="status"
        class="d-flex flex-wrap align-items-center justify-content-between gap-3 bg-1 p-4"
        style="border-radius: var(--radius)"
      >
        <div class="d-flex align-items-center gap-2">
          <Check :size="16" aria-hidden="true" />
          <span class="fw-medium">You joined Northwind / Product as Editor.</span>
        </div>
        <Button type="button" variant="ghost" size="sm" @click="decision = 'pending'">Reset preview</Button>
      </div>
      <div
        v-else
        role="status"
        class="d-flex flex-wrap align-items-center justify-content-between gap-3 border p-4"
        style="border-radius: var(--radius)"
      >
        <span class="fg-3 small">Invitation declined. Jordan will not be notified until you confirm.</span>
        <Button type="button" variant="outline" size="sm" @click="decision = 'pending'">Undo</Button>
      </div>
    </article>
  </main>
</template>
