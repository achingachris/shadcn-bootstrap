<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { ArrowLeft, Mail, RefreshCw } from "@lucide/vue";

import { Button } from "@/components/ui/button";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).

const seconds = ref(30);
const resentCount = ref(0);

// Counts down to 0, one second at a time; with reduced motion it skips straight to 0.
let timer: number | undefined;
function countDown() {
  window.clearInterval(timer);
  if (seconds.value <= 0) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    seconds.value = 0;
    return;
  }
  timer = window.setInterval(() => {
    seconds.value = seconds.value > 0 ? seconds.value - 1 : 0;
    if (seconds.value === 0) window.clearInterval(timer);
  }, 1000);
}

// window is only there in the browser, so the countdown starts after mount.
onMounted(countDown);
onBeforeUnmount(() => window.clearInterval(timer));

function resend() {
  resentCount.value += 1;
  seconds.value = 30;
  countDown();
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
    <section class="w-100 d-flex flex-column gap-4" style="max-width: 34rem">
      <div class="d-flex align-items-center justify-content-between border-bottom pb-3">
        <span class="fw-semibold">Acme</span>
        <span class="fg-3 small" style="font-variant-numeric: tabular-nums">Expires in 15 min</span>
      </div>

      <div class="d-flex flex-column gap-3 pt-2">
        <Mail :size="24" aria-hidden="true" />
        <h1 class="mb-0" style="font-size: clamp(2.25rem, 5vw, 3.5rem); letter-spacing: -0.045em; line-height: 0.98">
          Check your mail.
        </h1>
        <p class="mb-0" style="font-size: 1.0625rem; line-height: 1.55">
          We sent a single-use sign-in link to
          <strong class="font-monospace fw-semibold">amina@northwind.com</strong>. Open it on this device to
          continue straight to your workspace.
        </p>
      </div>

      <div class="d-flex flex-wrap align-items-center gap-3 pt-2">
        <Button as="a" href="mailto:">Open mail app</Button>
        <Button type="button" variant="outline" :disabled="seconds > 0" @click="resend">
          <RefreshCw :size="15" aria-hidden="true" />
          <span v-if="seconds > 0" style="font-variant-numeric: tabular-nums">Resend in {{ seconds }}s</span>
          <template v-else>Send a new link</template>
        </Button>
      </div>

      <p v-if="resentCount > 0" role="status" class="fg-3 small mb-0">
        Fresh link sent ({{ resentCount }}). Older links are no longer valid.
      </p>

      <dl class="d-flex flex-column gap-2 border-top pt-4 mb-0 small">
        <div class="d-flex flex-wrap justify-content-between gap-2">
          <dt class="fg-3 fw-normal">Not in your inbox?</dt>
          <dd class="mb-0">Check spam or search for “Acme sign-in”.</dd>
        </div>
        <div class="d-flex flex-wrap justify-content-between gap-2">
          <dt class="fg-3 fw-normal">Prefer another method?</dt>
          <dd class="mb-0">
            <a href="#">Sign in with a password or passkey</a>
          </dd>
        </div>
      </dl>

      <p class="mb-0 small">
        <a href="#" class="d-inline-flex align-items-center gap-1 fg-3 text-decoration-none">
          <ArrowLeft :size="14" aria-hidden="true" />
          Back to sign in
        </a>
      </p>
    </section>
  </main>
</template>
