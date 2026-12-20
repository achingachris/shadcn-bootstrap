<script setup lang="ts">
import { computed, ref, type ComponentPublicInstance } from "vue";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

function formatCard(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

const number = ref("");
const name = ref("");
const expiry = ref("");
const cvc = ref("");

const numberInput = ref<ComponentPublicInstance | null>(null);
const expiryInput = ref<ComponentPublicInstance | null>(null);
const cvcInput = ref<ComponentPublicInstance | null>(null);

const displayNumber = computed(() => {
  const padded = (number.value.replace(/\s/g, "") + "••••••••••••••••").slice(0, 16);
  return padded.replace(/(.{4})/g, "$1 ").trim();
});

// Like React's controlled inputs, a field always shows the formatted value. When formatting drops
// what was typed (a letter, a 17th digit), the value doesn't change and Vue doesn't re-render the
// field, so the formatted value is written back to it.
function writeBack(field: ComponentPublicInstance | null, value: string) {
  const el = field?.$el as HTMLInputElement | undefined;
  if (el && el.value !== value) el.value = value;
}

function onNumber(value: string | number | undefined) {
  number.value = formatCard(String(value ?? ""));
  writeBack(numberInput.value, number.value);
}

function onExpiry(value: string | number | undefined) {
  expiry.value = formatExpiry(String(value ?? ""));
  writeBack(expiryInput.value, expiry.value);
}

function onCvc(value: string | number | undefined) {
  cvc.value = String(value ?? "").replace(/\D/g, "").slice(0, 4);
  writeBack(cvcInput.value, cvc.value);
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 36rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Add a card</h1>
      <p class="fg-3 mb-0">Numbers update the preview as you type.</p>
    </header>

    <div :class="$style.preview" aria-hidden="true">
      <p class="small" style="opacity: 0.7">Acme Card</p>
      <p :class="$style.number">{{ displayNumber }}</p>
      <div class="d-flex justify-content-between gap-3">
        <div>
          <p class="small mb-1" style="opacity: 0.65">Cardholder</p>
          <h2 class="h6 text-uppercase mb-0">{{ name || "Your name" }}</h2>
        </div>
        <div>
          <p class="small mb-1" style="opacity: 0.65">Expires</p>
          <h2 class="h6 mb-0">{{ expiry || "MM/YY" }}</h2>
        </div>
      </div>
    </div>

    <form class="d-flex flex-column gap-4" @submit.prevent>
      <FieldGroup>
        <Field>
          <FieldLabel for="card-number">Card number</FieldLabel>
          <Input
            id="card-number"
            ref="numberInput"
            inputmode="numeric"
            autocomplete="cc-number"
            placeholder="ACCT-000035"
            :model-value="number"
            required
            @update:model-value="onNumber"
          />
        </Field>
        <Field>
          <FieldLabel for="card-name">Name on card</FieldLabel>
          <Input id="card-name" v-model="name" autocomplete="cc-name" required />
        </Field>
        <Row :gutter="3">
          <Col :span="6">
            <Field>
              <FieldLabel for="card-expiry">Expiry</FieldLabel>
              <Input
                id="card-expiry"
                ref="expiryInput"
                inputmode="numeric"
                autocomplete="cc-exp"
                placeholder="MM/YY"
                :model-value="expiry"
                required
                @update:model-value="onExpiry"
              />
            </Field>
          </Col>
          <Col :span="6">
            <Field>
              <FieldLabel for="card-cvc">CVC</FieldLabel>
              <Input
                id="card-cvc"
                ref="cvcInput"
                inputmode="numeric"
                autocomplete="cc-csc"
                placeholder="123"
                maxlength="4"
                :model-value="cvc"
                required
                @update:model-value="onCvc"
              />
            </Field>
          </Col>
        </Row>
      </FieldGroup>
      <Button type="submit" class="align-self-start">Save card</Button>
    </form>
  </main>
</template>

<style module>
@layer custom {
  .preview {
    aspect-ratio: 1.586 / 1;
    border-radius: calc(var(--radius) + 0.25rem);
    background: var(--foreground);
    color: var(--background);
    padding: 1.25rem 1.5rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    letter-spacing: 0.06em;
    font-variant-numeric: tabular-nums;
  }

  .preview h2,
  .preview p {
    color: inherit;
    margin: 0;
  }

  .number {
    font-size: 1.15rem;
    font-family: var(--font-mono, ui-monospace, monospace);
  }
}
</style>
