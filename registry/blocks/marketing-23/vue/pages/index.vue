<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";

const rate = 8;

const seats = ref(12);
</script>

<template>
  <section class="px-7 py-11">
    <div class="d-flex flex-column gap-4" style="max-width: 28rem">
      <h2 class="mb-0" style="letter-spacing: -0.03em">Price it by the seat</h2>
      <p
        class="mb-0 fw-semibold"
        style="font-size: clamp(3rem, 8vw, 4.5rem); letter-spacing: -0.06em; line-height: 0.9; font-variant-numeric: tabular-nums"
      >${{ seats * rate }}<span class="fg-3" style="font-size: 1rem; letter-spacing: 0; font-weight: 500"> / month</span></p>
      <Field>
        <FieldLabel for="seats">Seats, {{ seats }}</FieldLabel>
        <div class="form-range">
          <input id="seats" v-model.number="seats" class="form-range-input" type="range" :min="1" :max="80">
        </div>
        <p class="fg-3 small mb-0">{{ seats }} × ${{ rate }}</p>
      </Field>
      <Button class="align-self-start">Start with {{ seats }} seats</Button>
    </div>
  </section>
</template>
