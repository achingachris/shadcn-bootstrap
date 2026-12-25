<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const methods = [
  { id: "card", title: "Card", detail: "Visa, Mastercard, Amex" },
  { id: "paypal", title: "PayPal", detail: "Pay with your PayPal balance" },
  { id: "mpesa", title: "M-Pesa", detail: "Mobile money in Kenya" },
] as const;

// RadioGroup's v-model is a string; the method ids are its values.
const method = ref<string>("card");
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Checkout</p>
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Payment</h1>
    </header>

    <RadioGroup v-model="method" aria-label="Payment method" class="d-flex flex-column gap-2">
      <label
        v-for="item in methods"
        :key="item.id"
        :for="`pay-${item.id}`"
        class="border p-3 d-flex align-items-start gap-3"
        :style="method === item.id ? { outline: '2px solid var(--foreground)', outlineOffset: '-2px' } : undefined"
      >
        <div class="radio-group-item pt-1">
          <RadioGroupItem :id="`pay-${item.id}`" :value="item.id" />
        </div>
        <div>
          <Label :for="`pay-${item.id}`" class="fw-medium">{{ item.title }}</Label>
          <p class="fg-3 small mb-0">{{ item.detail }}</p>
        </div>
      </label>
    </RadioGroup>

    <FieldGroup v-if="method === 'card'">
      <Field>
        <FieldLabel for="pay-card">Card number</FieldLabel>
        <Input id="pay-card" inputmode="numeric" autocomplete="cc-number" required />
      </Field>
      <div class="d-flex gap-3">
        <Field class="flex-grow-1">
          <FieldLabel for="pay-exp">Expiry</FieldLabel>
          <Input id="pay-exp" autocomplete="cc-exp" required />
        </Field>
        <Field class="flex-grow-1">
          <FieldLabel for="pay-cvc">CVC</FieldLabel>
          <Input id="pay-cvc" autocomplete="cc-csc" required />
        </Field>
      </div>
    </FieldGroup>

    <p v-if="method === 'paypal'" class="fg-3 mb-0">You will confirm the payment on PayPal after placing the order.</p>

    <Field v-if="method === 'mpesa'">
      <FieldLabel for="mpesa-phone">M-Pesa phone number</FieldLabel>
      <Input id="mpesa-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="07xx xxx xxx" required />
      <FieldDescription>We send an STK push to this number.</FieldDescription>
    </Field>

    <Button type="button" class="align-self-start">Pay now</Button>
  </main>
</template>
