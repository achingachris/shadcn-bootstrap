<script setup lang="ts">
import { ref } from "vue";
import { Check, X } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const current = {
  name: "Starter",
  price: "$12",
  features: ["1 workspace", "3 seats", "Basic reports"],
};

const next = {
  name: "Pro",
  price: "$29",
  features: ["Unlimited workspaces", "10 seats", "Advanced reports", "Priority support"],
};

const open = ref(true);
</script>

<template>
  <main class="min-vh-100 position-relative p-4 md:p-7">
    <div class="mx-auto" style="max-width: 40rem" :aria-hidden="open || undefined">
      <p class="fg-3 small mb-1">Billing</p>
      <h1 class="h2 mb-3" style="letter-spacing: -0.04em">Your plan</h1>
      <p class="mb-4">You are on Starter. Upgrade when you need more seats or advanced reports.</p>
      <Button type="button" @click="open = true">Compare upgrade</Button>
    </div>

    <div
      v-if="open"
      :class="`position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-4 ${$style.backdrop}`"
      role="presentation"
    >
      <div role="dialog" aria-modal="true" aria-labelledby="upgrade-title" :class="`p-4 md:p-5 ${$style.panel}`">
        <div class="d-flex align-items-start justify-content-between gap-3 mb-4">
          <div>
            <Badge variant="outline" class="mb-2">Upgrade</Badge>
            <h2 id="upgrade-title" class="h4 mb-1" style="letter-spacing: -0.03em">Move to Pro</h2>
            <p class="fg-3 small mb-0">Keep your data. Unlock the next tier today.</p>
          </div>
          <Button type="button" variant="ghost" size="icon-sm" aria-label="Close upgrade dialog" @click="open = false">
            <X :size="16" aria-hidden="true" />
          </Button>
        </div>

        <div class="d-grid grid-cols-2 gap-3 mb-4">
          <div class="border rounded-3 p-3">
            <p class="fg-3 small mb-1">Current</p>
            <p class="fw-semibold mb-1">{{ current.name }}</p>
            <p class="mb-3">
              <span class="h4 mb-0" style="letter-spacing: -0.03em">{{ current.price }}</span>
              <span class="fg-3 small">/mo</span>
            </p>
            <ul class="list-unstyled mb-0 d-flex flex-column gap-2">
              <li v-for="feature in current.features" :key="feature" class="d-flex align-items-start gap-2 small">
                <Check :size="14" class="flex-shrink-0 mt-1" aria-hidden="true" />
                {{ feature }}
              </li>
            </ul>
          </div>
          <div class="rounded-3 p-3" style="background: var(--foreground); color: var(--background)">
            <p class="small mb-1" style="opacity: 0.78">Next</p>
            <p class="fw-semibold mb-1" style="color: inherit">{{ next.name }}</p>
            <p class="mb-3" style="color: inherit">
              <span class="h4 mb-0" style="color: inherit; letter-spacing: -0.03em">{{ next.price }}</span>
              <span class="small" style="opacity: 0.78">/mo</span>
            </p>
            <ul class="list-unstyled mb-0 d-flex flex-column gap-2">
              <li v-for="feature in next.features" :key="feature" class="d-flex align-items-start gap-2 small">
                <Check :size="14" class="flex-shrink-0 mt-1" aria-hidden="true" />
                {{ feature }}
              </li>
            </ul>
          </div>
        </div>

        <Separator class="mb-4" />

        <div class="d-flex flex-wrap gap-2">
          <Button type="button" class="flex-grow-1">Upgrade to Pro</Button>
          <Button type="button" variant="outline" class="flex-grow-1" @click="open = false">Stay on Starter</Button>
        </div>
      </div>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .backdrop {
    background: color-mix(in oklch, var(--foreground) 42%, transparent);
  }

  .panel {
    max-width: 34rem;
    width: 100%;
    background: var(--background);
    color: var(--foreground);
    border-radius: calc(var(--radius) + 4px);
    box-shadow: 0 18px 48px color-mix(in oklch, var(--foreground) 18%, transparent);
  }

  @media (prefers-reduced-motion: reduce) {
    .panel {
      box-shadow: none;
    }
  }
}
</style>
