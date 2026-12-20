<script setup lang="ts">
import { ref } from "vue";
import { ArrowLeft, ArrowRight, Check } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Stepper, StepperDescription, StepperIndicator, StepperItem, StepperTitle } from "@/components/ui/stepper";

const steps = [
  { step: 1, title: "Information", description: "Contact and shipping" },
  { step: 2, title: "Shipping", description: "Delivery method" },
  { step: 3, title: "Payment", description: "Card details" },
];

const step = ref(1);
const done = ref(false);

function onSubmit() {
  if (step.value < steps.length) step.value += 1;
  else done.value = true;
}

function startAgain() {
  done.value = false;
  step.value = 1;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 52rem">
    <header class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
      <span class="fw-semibold">Acme</span>
      <span class="fg-3 small" style="font-variant-numeric: tabular-nums">
        {{ done ? "Complete" : `Step ${step} of ${steps.length}` }}
      </span>
    </header>

    <Row :gutter="6">
      <Col :span="12" :md="4">
        <Stepper :value="done ? steps.length + 1 : step" orientation="vertical">
          <StepperItem v-for="item in steps" :key="item.step" :step="item.step">
            <StepperIndicator />
            <div>
              <StepperTitle>{{ item.title }}</StepperTitle>
              <StepperDescription>{{ item.description }}</StepperDescription>
            </div>
          </StepperItem>
        </Stepper>
      </Col>
      <Col :span="12" :md="8">
        <section v-if="done" role="status" class="border-top pt-4 d-flex flex-column gap-3">
          <Check :size="24" aria-hidden="true" />
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Order confirmed</h1>
          <p class="fg-3 mb-0">Reference #ACM-48291. A receipt is on its way.</p>
          <Button type="button" variant="outline" class="align-self-start" @click="startAgain">Start again</Button>
        </section>
        <form v-else class="border-top pt-4 d-flex flex-column gap-4" @submit.prevent="onSubmit">
          <div>
            <p class="fg-3 small mb-1">{{ steps[step - 1].title }}</p>
            <h1 class="h3 mb-0" style="letter-spacing: -0.03em">
              {{ step === 1 ? "Where should we send it?" : step === 2 ? "How fast?" : "How will you pay?" }}
            </h1>
          </div>

          <FieldGroup v-if="step === 1">
            <Field>
              <FieldLabel for="ms-email">Email</FieldLabel>
              <Input id="ms-email" type="email" required autocomplete="email" />
            </Field>
            <Field>
              <FieldLabel for="ms-address">Address</FieldLabel>
              <Input id="ms-address" required autocomplete="street-address" />
            </Field>
            <Field>
              <FieldLabel for="ms-city">City</FieldLabel>
              <Input id="ms-city" required autocomplete="address-level2" />
            </Field>
          </FieldGroup>

          <Field v-if="step === 2">
            <FieldLabel for="ms-ship">Shipping method</FieldLabel>
            <NativeSelect id="ms-ship" required>
              <NativeSelectOption value="standard" selected>Standard · 5 to 7 days · $12</NativeSelectOption>
              <NativeSelectOption value="express">Express · 2 days · $24</NativeSelectOption>
              <NativeSelectOption value="overnight">Overnight · $42</NativeSelectOption>
            </NativeSelect>
          </Field>

          <FieldGroup v-if="step === 3">
            <Field>
              <FieldLabel for="ms-card">Card number</FieldLabel>
              <Input id="ms-card" inputmode="numeric" autocomplete="cc-number" required />
            </Field>
            <Row :cols="2" :gutter="3">
              <Col>
                <Field>
                  <FieldLabel for="ms-exp">Expiry</FieldLabel>
                  <Input id="ms-exp" autocomplete="cc-exp" required />
                </Field>
              </Col>
              <Col>
                <Field>
                  <FieldLabel for="ms-cvc">CVC</FieldLabel>
                  <Input id="ms-cvc" autocomplete="cc-csc" required />
                </Field>
              </Col>
            </Row>
          </FieldGroup>

          <div class="d-flex flex-wrap gap-2">
            <Button v-if="step > 1" type="button" variant="outline" @click="step -= 1">
              <ArrowLeft :size="16" aria-hidden="true" />
              Back
            </Button>
            <Button type="submit">
              {{ step === steps.length ? "Place order" : "Continue" }}
              <ArrowRight v-if="step < steps.length" :size="16" aria-hidden="true" />
            </Button>
          </div>
        </form>
      </Col>
    </Row>
  </main>
</template>
