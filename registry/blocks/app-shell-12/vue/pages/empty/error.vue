<script setup lang="ts">
import { ref } from "vue";
import { AlertTriangle, RefreshCw } from "@lucide/vue";

import { Button } from "@/components/ui/button";

const attempts = ref(0);
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7">
    <section role="alert" class="w-100 border-top border-bottom py-6 d-flex flex-column gap-4" style="max-width: 36rem">
      <div class="d-flex align-items-center justify-content-between gap-2">
        <span class="d-inline-flex align-items-center gap-2 small fw-medium">
          <AlertTriangle :size="16" aria-hidden="true" />
          Unable to load records
        </span>
        <span class="fg-3 small font-monospace">ERR_UPSTREAM_TIMEOUT</span>
      </div>

      <div>
        <h1 class="h3 mb-2" style="letter-spacing: -0.03em">We could not reach the reporting service.</h1>
        <p class="fg-3 mb-0">
          Your workspace data is safe, but this view timed out after 10 seconds. Retry now or inspect the incident log.
        </p>
      </div>

      <div class="d-flex flex-wrap align-items-center gap-3">
        <Button type="button" @click="attempts++">
          <RefreshCw :size="14" aria-hidden="true" />
          Try again
        </Button>
        <a href="#" class="small fg-3">Check service status</a>
      </div>

      <p v-if="attempts > 0" role="status" class="fg-3 small mb-0 font-monospace">
        Retry #{{ attempts }} queued · Request ID req_01j9x7f3k
      </p>
    </section>
  </main>
</template>
