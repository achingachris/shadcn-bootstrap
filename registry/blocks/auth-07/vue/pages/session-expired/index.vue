<script setup lang="ts">
import { ref } from "vue";
import { Clock, Fingerprint, LogOut } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const password = ref("");
const unlocked = ref(false);

function lockAgain() {
  unlocked.value = false;
  password.value = "";
}

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main :class="$style.stage">
    <div :class="$style.backdrop" aria-hidden="true">
      <div :class="$style.bar" />
      <div :class="$style.grid">
        <div :class="$style.pane" />
        <div :class="$style.pane" />
        <div :class="$style.pane" />
      </div>
    </div>

    <section
      class="position-relative w-100 bg-body border p-5 md:p-7 d-flex flex-column gap-4"
      style="max-width: 26rem; border-radius: calc(var(--radius) + 4px)"
    >
      <div class="d-flex align-items-center justify-content-between gap-2">
        <Badge variant="outline" class="d-inline-flex align-items-center gap-1">
          <Clock :size="12" aria-hidden="true" />
          Session expired
        </Badge>
        <span class="fg-3 small">Idle 30m</span>
      </div>

      <div class="d-flex align-items-center gap-3 border-top border-bottom py-3">
        <Avatar>
          <AvatarFallback>AO</AvatarFallback>
        </Avatar>
        <div class="min-w-0">
          <p class="mb-0 fw-medium">Amina Okonkwo</p>
          <p class="fg-3 small mb-0 text-truncate">amina@northwind.com</p>
        </div>
      </div>

      <div v-if="unlocked" role="status" class="d-flex flex-column gap-3">
        <h1 class="h4 mb-0" style="letter-spacing: -0.03em">Session restored</h1>
        <p class="fg-3 small mb-0">Your unsaved draft on Q3 Launch Brief is still intact.</p>
        <div>
          <Button type="button" variant="outline" size="sm" @click="lockAgain">Lock again</Button>
        </div>
      </div>
      <form v-else class="d-flex flex-column gap-4" @submit.prevent="unlocked = true">
        <div>
          <h1 class="h4 mb-1" style="letter-spacing: -0.03em">Confirm it is still you</h1>
          <p class="fg-3 small mb-0">
            For security, Northwind locks inactive sessions. Your draft is saved locally.
          </p>
        </div>

        <FieldGroup>
          <Field>
            <FieldLabel for="reauth-password">Password</FieldLabel>
            <Input id="reauth-password" v-model="password" type="password" autocomplete="current-password" required />
            <FieldDescription>Password managers and paste are supported.</FieldDescription>
          </Field>
        </FieldGroup>

        <div class="d-flex flex-column gap-2">
          <Button type="submit" class="w-100">Unlock workspace</Button>
          <Button type="button" variant="outline" class="w-100" @click="unlocked = true">
            <Fingerprint :size="15" aria-hidden="true" />
            Unlock with passkey
          </Button>
        </div>

        <div class="border-top pt-3 d-flex align-items-center justify-content-between small">
          <span class="fg-3">Not Amina?</span>
          <a href="#" class="d-inline-flex align-items-center gap-1 fg-body">
            <LogOut :size="14" aria-hidden="true" />
            Switch account
          </a>
        </div>
      </form>
    </section>
  </main>
</template>

<style module>
@layer custom {
  .stage {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 1.75rem;
    overflow: hidden;
    background: var(--muted);
  }

  .backdrop {
    position: absolute;
    inset: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    pointer-events: none;
    opacity: 0.45;
  }

  .bar {
    height: 2.5rem;
    background: var(--background);
    border: 1px solid var(--border);
    border-radius: var(--radius);
  }

  .grid {
    display: grid;
    flex: 1;
    grid-template-columns: 14rem 1fr 16rem;
    gap: 1rem;
  }

  .pane {
    background: var(--background);
    border: 1px solid var(--border);
    border-radius: var(--radius);
  }

  @media (max-width: 767.98px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
}
</style>
