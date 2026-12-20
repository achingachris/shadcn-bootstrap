<script setup lang="ts">
import { ref } from "vue";
import { Check, Lock } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const requested = ref(false);

// The link is a plain <a> so the block runs anywhere Vue does; with vue-router, swap it for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7">
    <section class="w-100 d-flex flex-column gap-4" style="max-width: 36rem">
      <div class="d-flex align-items-center justify-content-between border-bottom pb-3">
        <span class="d-inline-flex align-items-center gap-2 small fw-medium">
          <Lock :size="15" aria-hidden="true" />
          Restricted section
        </span>
        <Badge variant="outline">Current role: Editor</Badge>
      </div>

      <div>
        <h1 class="h2 mb-2" style="letter-spacing: -0.04em">Billing &amp; Invoices requires Admin access.</h1>
        <p class="fg-3 mb-0">
          Signed in as <span class="font-monospace">amina@northwind.com</span>. Workspace admins manage payment
          methods, tax records, and seat upgrades.
        </p>
      </div>

      <div v-if="requested" role="status" class="bg-1 p-3 d-flex align-items-center gap-2 small" style="border-radius: var(--radius)">
        <Check :size="15" aria-hidden="true" />
        <span>Access request sent to Jordan Kim and Samir Rahman.</span>
      </div>
      <div v-else class="d-flex flex-wrap gap-2">
        <Button type="button" @click="requested = true">Request admin access</Button>
        <Button variant="outline" as="a" href="#">Back to overview</Button>
      </div>
    </section>
  </main>
</template>
