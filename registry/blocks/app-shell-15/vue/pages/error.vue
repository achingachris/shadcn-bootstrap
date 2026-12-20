<script setup lang="ts">
import { ref } from "vue";
import { Check, Copy, RefreshCw } from "@lucide/vue";

import { Button } from "@/components/ui/button";

const traceId = "req_01j9x7f3k9m2p4";

const copied = ref(false);

function copy() {
  navigator.clipboard?.writeText(traceId).catch(() => {});
  copied.value = true;
}

function reload() {
  window.location.reload();
}

// The link is a plain <a> so the block runs anywhere Vue does; with vue-router, swap it for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
    <section role="alert" class="w-100 d-flex flex-column gap-4" style="max-width: 40rem">
      <div class="d-flex align-items-center justify-content-between border-bottom pb-3">
        <span class="font-monospace small fw-medium">HTTP 500</span>
        <span class="fg-3 small">Internal server error</span>
      </div>

      <h1 class="mb-0" style="font-size: clamp(2.25rem, 5vw, 3.5rem); letter-spacing: -0.045em; line-height: 0.98">
        Something broke on our side.
      </h1>

      <p class="fg-3 mb-0" style="line-height: 1.6">
        We logged this failure automatically and notified the on-call engineer. Try reloading the page, or share the
        request ID below if the issue persists.
      </p>

      <div
        class="bg-1 border p-3 d-flex flex-wrap align-items-center justify-content-between gap-2"
        style="border-radius: var(--radius)"
      >
        <div>
          <span class="fg-3 d-block" style="font-size: 0.75rem">Request ID</span>
          <code class="font-monospace small">{{ traceId }}</code>
        </div>
        <Button type="button" variant="outline" size="sm" @click="copy">
          <Check v-if="copied" :size="14" aria-hidden="true" />
          <Copy v-else :size="14" aria-hidden="true" />
          {{ copied ? "Copied" : "Copy ID" }}
        </Button>
      </div>

      <div class="d-flex flex-wrap gap-2 pt-2">
        <Button type="button" @click="reload">
          <RefreshCw :size="14" aria-hidden="true" />
          Reload page
        </Button>
        <Button variant="outline" as="a" href="#">View status page</Button>
      </div>
    </section>
  </main>
</template>
