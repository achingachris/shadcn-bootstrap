<script setup lang="ts">
import { computed, ref } from "vue";
import { Check, X } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PasswordStrength, PasswordStrengthText } from "@/components/ui/password-strength";

const rules = [
  { id: "length", label: "At least 12 characters", test: (v: string) => v.length >= 12 },
  { id: "upper", label: "One uppercase letter", test: (v: string) => /[A-Z]/.test(v) },
  { id: "lower", label: "One lowercase letter", test: (v: string) => /[a-z]/.test(v) },
  { id: "number", label: "One number", test: (v: string) => /\d/.test(v) },
  { id: "symbol", label: "One symbol", test: (v: string) => /[^A-Za-z0-9]/.test(v) },
];

const current = ref("");
const next = ref("");
const confirm = ref("");
const saved = ref(false);

const checks = computed(() => rules.map((rule) => ({ ...rule, ok: rule.test(next.value) })));
const allOk = computed(() => checks.value.every((c) => c.ok));
const match = computed(() => next.value.length > 0 && next.value === confirm.value);
const mismatch = computed(() => confirm.value.length > 0 && !match.value);

function submit() {
  if (allOk.value && match.value && current.value) saved.value = true;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 28rem">
    <Card>
      <CardHeader>
        <CardTitle>Change password</CardTitle>
        <CardDescription>Pick a new password you do not use anywhere else.</CardDescription>
      </CardHeader>
      <CardContent>
        <p v-if="saved" class="mb-0" role="status">Password updated. Sign in again on other devices.</p>
        <form v-else class="d-flex flex-column gap-4" @submit.prevent="submit">
          <FieldGroup>
            <Field>
              <FieldLabel for="current-password">Current password</FieldLabel>
              <Input id="current-password" v-model="current" type="password" autocomplete="current-password" required />
            </Field>
            <Field>
              <FieldLabel for="new-password">New password</FieldLabel>
              <Input id="new-password" v-model="next" type="password" autocomplete="new-password" required />
              <PasswordStrength :min-length="12" />
              <PasswordStrengthText />
            </Field>
            <Field>
              <FieldLabel for="confirm-password">Confirm password</FieldLabel>
              <Input
                id="confirm-password"
                v-model="confirm"
                type="password"
                autocomplete="new-password"
                required
                :aria-invalid="mismatch ? true : undefined"
              />
              <FieldDescription v-if="mismatch" class="fg-danger mb-0">Passwords do not match.</FieldDescription>
            </Field>
          </FieldGroup>

          <ul class="list-unstyled d-flex flex-column gap-2 mb-0">
            <li v-for="check in checks" :key="check.id" class="d-flex align-items-center gap-2 small">
              <Check v-if="check.ok" :size="14" class="fg-success" aria-hidden="true" />
              <X v-else :size="14" class="fg-3" aria-hidden="true" />
              <span :class="check.ok ? undefined : 'fg-3'">{{ check.label }}</span>
            </li>
          </ul>

          <Button type="submit" :disabled="!allOk || !match || !current">Update password</Button>
        </form>
      </CardContent>
      <CardFooter v-if="saved">
        <Button type="button" variant="outline" @click="saved = false">Change again</Button>
      </CardFooter>
    </Card>
  </main>
</template>
