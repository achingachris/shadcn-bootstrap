<script setup lang="ts">
import { ref } from "vue";
import { Check, X } from "@lucide/vue";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Status = "idle" | "applied" | "invalid" | "expired";

const rules: Record<string, Status> = {
  SPRING20: "applied",
  OLDCODE: "expired",
};

const value = ref("");
const status = ref<Status>("idle");
const appliedCode = ref<string | null>(null);

function apply() {
  const code = value.value.trim().toUpperCase();
  if (!code) return;
  const next = rules[code] ?? "invalid";
  status.value = next;
  appliedCode.value = next === "applied" ? code : null;
}

function clear() {
  status.value = "idle";
  appliedCode.value = null;
  value.value = "";
}

function onChange(next: string | number | undefined) {
  value.value = String(next ?? "");
  if (status.value !== "idle") status.value = "idle";
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Checkout</p>
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Coupon</h1>
    </header>

    <p class="fg-3 small mb-0">Try <code>SPRING20</code>, <code>OLDCODE</code>, or any other value.</p>

    <Alert v-if="status === 'applied' && appliedCode">
      <AlertTitle class="d-flex align-items-center gap-2">
        <Check :size="16" aria-hidden="true" />
        Coupon applied
      </AlertTitle>
      <AlertDescription>
        <span class="d-flex align-items-center justify-content-between gap-2 flex-wrap">
          <span>
            <strong>{{ appliedCode }}</strong> saves 20% on this order.
          </span>
          <Button type="button" variant="outline" size="sm" @click="clear">
            <X :size="14" aria-hidden="true" />
            Remove
          </Button>
        </span>
      </AlertDescription>
    </Alert>
    <Field v-else>
      <FieldLabel for="coupon">Discount code</FieldLabel>
      <div class="d-flex flex-wrap gap-2">
        <Input
          id="coupon"
          class="flex-grow-1"
          :model-value="value"
          placeholder="Enter code"
          autocomplete="off"
          :aria-invalid="status === 'invalid' || status === 'expired'"
          @update:model-value="onChange"
          @keydown.enter.prevent="apply"
        />
        <Button type="button" @click="apply">Apply</Button>
      </div>
      <FieldDescription v-if="status === 'invalid'" class="fg-danger">That code is not valid.</FieldDescription>
      <FieldDescription v-if="status === 'expired'" class="fg-danger">That code has expired.</FieldDescription>
    </Field>
  </main>
</template>
