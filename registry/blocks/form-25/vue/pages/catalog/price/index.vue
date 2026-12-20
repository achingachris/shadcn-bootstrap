<script setup lang="ts">
import { ref } from "vue";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

const MIN = 0;
const MAX = 1000;

const min = ref(120);
const max = ref(640);

const clampMin = (value: number) => Math.min(Math.max(MIN, value), max.value);
const clampMax = (value: number) => Math.max(Math.min(MAX, value), min.value);

// The controls are controlled, as in React: each one shows the clamped value. When clamping leaves
// the value as it was, nothing re-renders, so put the control back on it here. Runs after the
// v-model update, so the value is already clamped.
function pin(event: Event, value: number) {
  const el = event.target as HTMLInputElement;
  if (el.value !== String(value)) el.value = String(value);
}

function reset() {
  min.value = 0;
  max.value = 1000;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Price range</h1>
      <p class="fg-3 mb-0">Sliders and number fields stay in sync.</p>
    </header>

    <Field>
      <FieldLabel for="price-min-slider">Minimum · ${{ min }}</FieldLabel>
      <Slider
        id="price-min-slider"
        :min="MIN"
        :max="MAX"
        :step="10"
        :model-value="min"
        @update:model-value="(value) => (min = clampMin(value ?? MIN))"
        @input="pin($event, min)"
      />
    </Field>

    <Field>
      <FieldLabel for="price-max-slider">Maximum · ${{ max }}</FieldLabel>
      <Slider
        id="price-max-slider"
        :min="MIN"
        :max="MAX"
        :step="10"
        :model-value="max"
        @update:model-value="(value) => (max = clampMax(value ?? MAX))"
        @input="pin($event, max)"
      />
    </Field>

    <Row :gutter="3">
      <Col :span="6">
        <Field>
          <FieldLabel for="price-min">Min</FieldLabel>
          <Input
            id="price-min"
            type="number"
            :min="MIN"
            :max="max"
            :model-value="min"
            @update:model-value="(value) => (min = clampMin(Number(value) || MIN))"
            @input="pin($event, min)"
          />
        </Field>
      </Col>
      <Col :span="6">
        <Field>
          <FieldLabel for="price-max">Max</FieldLabel>
          <Input
            id="price-max"
            type="number"
            :min="min"
            :max="MAX"
            :model-value="max"
            @update:model-value="(value) => (max = clampMax(Number(value) || MAX))"
            @input="pin($event, max)"
          />
        </Field>
      </Col>
    </Row>

    <div class="d-flex gap-2">
      <Button type="button">Apply range</Button>
      <Button type="button" variant="outline" @click="reset">Reset</Button>
    </div>
  </main>
</template>
