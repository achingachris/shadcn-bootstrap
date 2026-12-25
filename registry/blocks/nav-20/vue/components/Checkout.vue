<script setup lang="ts">
import { computed, ref } from "vue";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Stepper, StepperIndicator, StepperItem, StepperTitle } from "@/components/ui/stepper";

const steps = [
  { title: "Account", field: "Email", id: "checkout-email", type: "email", placeholder: "amina@acme.com" },
  { title: "Shipping", field: "Address", id: "checkout-address", type: "text", placeholder: "12 Harambee Avenue" },
  { title: "Payment", field: "Card", id: "checkout-card", type: "text", placeholder: "4242 4242 4242 4242" },
  { title: "Review", field: "Order note", id: "checkout-note", type: "text", placeholder: "Leave at reception" },
];

const step = ref(1);
const current = computed(() => steps[step.value - 1]);

function next() {
  step.value = Math.min(steps.length, step.value + 1);
}

function back() {
  step.value = Math.max(1, step.value - 1);
}
</script>

<template>
  <div class="d-flex min-vh-100 flex-column gap-5 p-7">
    <div style="max-width: 40rem">
      <h1 class="h3 mb-4">Checkout</h1>
      <Stepper :value="step" orientation="horizontal" class="w-100">
        <StepperItem v-for="(item, index) in steps" :key="item.title" :step="index + 1">
          <StepperIndicator />
          <StepperTitle>{{ item.title }}</StepperTitle>
        </StepperItem>
      </Stepper>
    </div>
    <form class="d-grid gap-3" style="max-width: 24rem" @submit.prevent="next">
      <div class="d-grid gap-2">
        <label class="form-label mb-0" :for="current.id">{{ current.field }}</label>
        <Input :id="current.id" :type="current.type" :placeholder="current.placeholder" />
      </div>
      <div class="d-flex gap-2">
        <Button type="button" variant="outline" :disabled="step === 1" @click="back">Back</Button>
        <Button type="submit">{{ step === steps.length ? "Place order" : "Continue" }}</Button>
      </div>
    </form>
  </div>
</template>
