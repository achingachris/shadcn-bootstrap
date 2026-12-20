<script setup lang="ts">
import { computed, ref } from "vue";
import { KeyRound, ShieldCheck } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).

const mode = ref<"totp" | "recovery">("totp");
const code = ref("");
const recovery = ref("");
const trustDevice = ref(true);
const verified = ref(false);

const incomplete = computed(() => (mode.value === "totp" ? code.value.length < 6 : recovery.value.trim().length < 6));

function reset() {
  verified.value = false;
  code.value = "";
  recovery.value = "";
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center bg-1 p-7 md:p-11">
    <section
      class="w-100 bg-body border p-5 md:p-7 d-flex flex-column gap-4"
      style="max-width: 28rem; border-radius: calc(var(--radius) + 4px)"
    >
      <div class="d-flex align-items-center justify-content-between">
        <span class="d-inline-flex align-items-center gap-2 small fw-medium">
          <ShieldCheck :size="16" aria-hidden="true" />
          Two-factor verification
        </span>
        <span class="fg-3 small">Step 2 of 2</span>
      </div>

      <div v-if="verified" role="status" class="d-flex flex-column gap-3 border-top pt-4">
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Device verified</h1>
        <p class="fg-3 mb-0">
          {{
            trustDevice
              ? "This browser is trusted for 30 days. Redirecting you to Northwind."
              : "Signed in for this session only. Redirecting you to Northwind."
          }}
        </p>
        <div>
          <Button type="button" variant="outline" size="sm" @click="reset">Try another code</Button>
        </div>
      </div>
      <form v-else class="d-flex flex-column gap-4" @submit.prevent="verified = true">
        <div>
          <h1 class="h3 mb-2" style="letter-spacing: -0.03em">
            {{ mode === "totp" ? "Enter your 6-digit code" : "Enter a recovery code" }}
          </h1>
          <p class="fg-3 mb-0 small">
            {{
              mode === "totp"
                ? "Open your authenticator app and enter or paste the code for Acme."
                : "Use one of the backup codes saved when you enabled two-factor authentication."
            }}
          </p>
        </div>

        <FieldGroup>
          <Field v-if="mode === 'totp'">
            <FieldLabel for="otp-code">Authentication code</FieldLabel>
            <InputOTP id="otp-code" v-model="code" :max-length="6" @complete="verified = true">
              <InputOTPGroup>
                <InputOTPSlot :index="0" />
                <InputOTPSlot :index="1" />
                <InputOTPSlot :index="2" />
              </InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup>
                <InputOTPSlot :index="3" />
                <InputOTPSlot :index="4" />
                <InputOTPSlot :index="5" />
              </InputOTPGroup>
            </InputOTP>
            <FieldDescription>Paste from your password manager or authenticator app.</FieldDescription>
          </Field>
          <Field v-else>
            <FieldLabel for="recovery-code">Recovery code</FieldLabel>
            <Input
              id="recovery-code"
              v-model="recovery"
              autocomplete="one-time-code"
              required
              placeholder="XXXX-XXXX-XX"
              class="font-monospace"
            />
            <FieldDescription>Each recovery code can only be used once.</FieldDescription>
          </Field>

          <div class="d-flex align-items-center gap-2">
            <Checkbox id="trust-device" v-model="trustDevice" />
            <label for="trust-device" class="small mb-0" style="cursor: pointer">Trust this browser for 30 days</label>
          </div>
        </FieldGroup>

        <Button type="submit" class="w-100" :disabled="incomplete">Verify and continue</Button>

        <div class="border-top pt-3 d-flex flex-wrap align-items-center justify-content-between gap-2 small">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            class="px-0"
            @click="mode = mode === 'totp' ? 'recovery' : 'totp'"
          >
            <KeyRound :size="14" aria-hidden="true" />
            {{ mode === "totp" ? "Use a recovery code" : "Use authenticator app" }}
          </Button>
          <a href="#" class="fg-3">Use a passkey instead</a>
        </div>
      </form>
    </section>
  </main>
</template>
