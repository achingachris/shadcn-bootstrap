<script setup lang="ts">
import { ref } from "vue";
import { Check, Fingerprint, Laptop, Smartphone } from "@lucide/vue";

import { Button } from "@/components/ui/button";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).

// The primary button, inverted to sit on the dark panel.
const onInverted = {
  "--bs-btn-color": "var(--foreground)",
  "--bs-btn-bg": "var(--background)",
  "--bs-btn-border-color": "var(--background)",
  "--bs-btn-hover-color": "var(--foreground)",
  "--bs-btn-hover-bg": "var(--background)",
  "--bs-btn-hover-border-color": "var(--background)",
};

const flows = ["signin", "enroll"] as const;
const flow = ref<"signin" | "enroll">("signin");
const status = ref<"idle" | "done">("idle");

function choose(item: "signin" | "enroll") {
  flow.value = item;
  status.value = "idle";
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
    <section class="w-100 border overflow-hidden" style="max-width: 30rem; border-radius: calc(var(--radius) + 6px)">
      <div class="p-6 md:p-7 d-flex flex-column gap-4" style="background: var(--foreground); color: var(--background)">
        <div class="d-flex align-items-center justify-content-between gap-2">
          <span class="fw-semibold">Acme</span>
          <div role="tablist" aria-label="Passkey flow" class="d-flex gap-1">
            <button
              v-for="item in flows"
              :key="item"
              type="button"
              role="tab"
              :aria-selected="flow === item"
              class="btn btn-sm"
              :style="{
                background: flow === item ? 'var(--background)' : 'transparent',
                color: flow === item ? 'var(--foreground)' : 'var(--background)',
                borderColor: flow === item ? 'var(--background)' : 'color-mix(in oklch, var(--background) 30%, transparent)',
                cursor: 'pointer',
              }"
              @click="choose(item)"
            >
              {{ item === "signin" ? "Sign in" : "Add key" }}
            </button>
          </div>
        </div>

        <div class="d-flex flex-column gap-2 pt-2">
          <Fingerprint :size="28" aria-hidden="true" />
          <h1 class="h2 mb-0" style="color: inherit; letter-spacing: -0.04em; line-height: 1.05">
            {{ flow === "signin" ? "Use your passkey" : "Save a passkey on this device" }}
          </h1>
          <p class="mb-0 small" style="opacity: 0.78; line-height: 1.55">
            {{
              flow === "signin"
                ? "Confirm with Touch ID or your security key. Your biometric never leaves this device."
                : "Skip passwords and SMS codes next time. Passkeys sync across your signed-in devices."
            }}
          </p>
        </div>

        <div>
          <Button type="button" :style="onInverted" class="w-100" @click="status = 'done'">
            <template v-if="status === 'done'">
              <Check :size="16" aria-hidden="true" />
              {{ flow === "signin" ? "Verified with Touch ID" : "Passkey saved to MacBook Pro" }}
            </template>
            <template v-else-if="flow === 'signin'">Continue with passkey</template>
            <template v-else>Create passkey</template>
          </Button>
        </div>
      </div>

      <div class="p-6 md:p-7 bg-body d-flex flex-column gap-4">
        <dl class="d-flex flex-column gap-3 mb-0 small">
          <div class="d-flex align-items-start gap-3">
            <Laptop :size="16" class="mt-1 flex-shrink-0 fg-3" aria-hidden="true" />
            <div>
              <dt class="fw-medium">This device</dt>
              <dd class="fg-3 mb-0">MacBook Pro · Touch ID ready</dd>
            </div>
          </div>
          <div class="d-flex align-items-start gap-3">
            <Smartphone :size="16" class="mt-1 flex-shrink-0 fg-3" aria-hidden="true" />
            <div>
              <dt class="fw-medium">Another device</dt>
              <dd class="fg-3 mb-0">Scan a QR code with your phone or insert a USB security key.</dd>
            </div>
          </div>
        </dl>

        <div class="border-top pt-3 d-flex flex-wrap align-items-center justify-content-between gap-2 small">
          <a href="#">Sign in with email instead</a>
          <Button v-if="status === 'done'" type="button" variant="ghost" size="sm" @click="status = 'idle'">Reset</Button>
          <span v-else class="fg-3">WebAuthn / FIDO2</span>
        </div>
      </div>
    </section>
  </main>
</template>
