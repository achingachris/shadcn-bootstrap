<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

function ageFrom(dob: string) {
  const born = new Date(dob);
  if (Number.isNaN(born.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - born.getFullYear();
  const month = today.getMonth() - born.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < born.getDate())) age -= 1;
  return age;
}

const dob = ref("");
const result = ref<"idle" | "allowed" | "blocked" | "invalid">("idle");

function onDob(value: string | number | undefined) {
  dob.value = String(value ?? "");
  result.value = "idle";
}

function submit() {
  const age = ageFrom(dob.value);
  if (age === null) {
    result.value = "invalid";
    return;
  }
  result.value = age >= 18 ? "allowed" : "blocked";
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
    <section class="w-100 border rounded-4 p-4 md:p-12 bg-body" style="max-width: 28rem">
      <div v-if="result === 'allowed'">
        <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Welcome in</h1>
        <p class="fg-3 mb-4">You meet the age requirement for this catalog.</p>
        <Button type="button" variant="outline" @click="result = 'idle'">Reset gate</Button>
      </div>
      <form v-else class="d-flex flex-column gap-4" @submit.prevent="submit">
        <div>
          <p class="fg-3 small mb-1">Age verification</p>
          <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Confirm your date of birth</h1>
          <p class="fg-3 mb-0">You must be 18 or older to continue.</p>
        </div>

        <FieldGroup>
          <Field>
            <FieldLabel for="age-dob">Date of birth</FieldLabel>
            <Input id="age-dob" type="date" required :model-value="dob" @update:model-value="onDob" />
            <FieldDescription>We only use this check for access. It is not stored.</FieldDescription>
          </Field>
        </FieldGroup>

        <p
          v-if="result === 'blocked'"
          class="small mb-0"
          role="alert"
          style="color: var(--destructive)"
        >
          You do not meet the age requirement.
        </p>
        <p
          v-if="result === 'invalid'"
          class="small mb-0"
          role="alert"
          style="color: var(--destructive)"
        >
          Enter a valid date of birth.
        </p>

        <Button type="submit">Continue</Button>
      </form>
    </section>
  </main>
</template>
