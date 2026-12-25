<script setup lang="ts">
import { ref } from "vue";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const amounts = [50, 100, 150, 200] as const;

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

const amount = ref<(typeof amounts)[number]>(100);
const to = ref("Jordan");
const from = ref("Alex");
const message = ref("Happy birthday. Pick something you love.");
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 64rem">
    <header class="border-bottom pb-4 mb-5">
      <p class="fg-3 small mb-1">Gifts</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Gift card</h1>
    </header>

    <Row :gutter="6">
      <Col :span="12" :lg="6">
        <form class="d-flex flex-column gap-4" @submit.prevent>
          <Field>
            <FieldLabel id="amount-label">Amount</FieldLabel>
            <div class="d-flex flex-wrap gap-2" role="radiogroup" aria-labelledby="amount-label">
              <button
                v-for="value in amounts"
                :key="value"
                type="button"
                role="radio"
                :aria-checked="amount === value"
                :class="['btn', amount === value ? 'btn-solid' : 'btn-outline']"
                @click="amount = value"
              >
                {{ formatPrice(value) }}
              </button>
            </div>
          </Field>

          <FieldGroup>
            <Field>
              <FieldLabel for="gift-to">To</FieldLabel>
              <Input id="gift-to" v-model="to" required autocomplete="off" />
            </Field>
            <Field>
              <FieldLabel for="gift-from">From</FieldLabel>
              <Input id="gift-from" v-model="from" required autocomplete="nickname" />
            </Field>
            <Field>
              <FieldLabel for="gift-message">Message</FieldLabel>
              <Textarea id="gift-message" v-model="message" :rows="4" :maxlength="160" />
            </Field>
          </FieldGroup>

          <Button type="submit" class="align-self-start">Purchase gift card</Button>
        </form>
      </Col>
      <Col :span="12" :lg="6">
        <div
          class="border p-5 d-flex flex-column justify-content-between gap-4 h-100"
          style="background: var(--foreground); color: var(--background); min-block-size: 16rem"
          aria-live="polite"
        >
          <div>
            <p class="small mb-1 text-uppercase" style="letter-spacing: 0.08em; color: inherit; opacity: 0.7">
              Acme gift card
            </p>
            <p class="fs-3xl mb-0" style="letter-spacing: -0.04em; color: inherit; font-variant-numeric: tabular-nums">
              {{ formatPrice(amount) }}
            </p>
          </div>
          <div class="d-flex flex-column gap-2">
            <p class="mb-0" style="color: inherit">To {{ to || "Friend" }}</p>
            <p class="mb-0" style="color: inherit; opacity: 0.85">
              {{ message || "Your message appears here." }}
            </p>
            <p class="small mb-0" style="color: inherit; opacity: 0.7">From {{ from || "You" }}</p>
          </div>
        </div>
      </Col>
    </Row>
  </main>
</template>
