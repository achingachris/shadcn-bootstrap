<script setup lang="ts">
import { computed, ref } from "vue";
import { MapPin } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const saved = [
  {
    id: "home",
    label: "Home",
    line: "14 Moi Avenue, Mombasa 80100, Kenya",
  },
  {
    id: "office",
    label: "Office",
    line: "2nd Floor, Westlands Square, Nairobi 00100, Kenya",
  },
];

const mode = ref<string | undefined>("saved");
const selected = ref("home");
const country = ref<string | undefined>("KE");

const showState = computed(() => country.value === "US" || country.value === "CA");
const postalLabel = computed(() => (country.value === "US" ? "ZIP code" : country.value === "GB" ? "Postcode" : "Postal code"));
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 40rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Shipping address</h1>
      <p class="fg-3 mb-0">Use a saved address or enter a new one.</p>
    </header>

    <RadioGroup v-model="mode" class="d-flex flex-column gap-2">
      <label class="d-flex align-items-start gap-3 border p-3 mb-0" style="border-radius: var(--radius); cursor: pointer">
        <RadioGroupItem id="addr-saved" value="saved" class="mt-1" />
        <span>
          <span class="d-block fw-medium">Saved addresses</span>
          <span class="small fg-3">Pick one you have used before.</span>
        </span>
      </label>
      <label class="d-flex align-items-start gap-3 border p-3 mb-0" style="border-radius: var(--radius); cursor: pointer">
        <RadioGroupItem id="addr-new" value="new" class="mt-1" />
        <span>
          <span class="d-block fw-medium">New address</span>
          <span class="small fg-3">Fields adjust to the country you pick.</span>
        </span>
      </label>
    </RadioGroup>

    <div v-if="mode === 'saved'" class="d-flex flex-column gap-2">
      <button
        v-for="address in saved"
        :key="address.id"
        type="button"
        :class="['text-start border p-3 bg-transparent', { 'border-2': selected === address.id }]"
        style="border-radius: var(--radius); cursor: pointer"
        :aria-pressed="selected === address.id"
        @click="selected = address.id"
      >
        <span class="d-flex align-items-center gap-2 fw-medium mb-1">
          <MapPin :size="14" aria-hidden="true" />
          {{ address.label }}
        </span>
        <span class="small fg-3">{{ address.line }}</span>
      </button>
      <Button type="button" class="align-self-start">Deliver here</Button>
    </div>
    <Card v-else>
      <CardHeader>
        <CardTitle>New address</CardTitle>
        <CardDescription>State and postal labels follow the country.</CardDescription>
      </CardHeader>
      <CardContent>
        <form class="d-flex flex-column gap-4" @submit.prevent>
          <FieldGroup>
            <Field>
              <FieldLabel for="full-name">Full name</FieldLabel>
              <Input id="full-name" autocomplete="name" required />
            </Field>
            <Field>
              <FieldLabel>Country</FieldLabel>
              <Select v-model="country">
                <SelectTrigger aria-label="Country">
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="KE">Kenya</SelectItem>
                  <SelectItem value="US">United States</SelectItem>
                  <SelectItem value="GB">United Kingdom</SelectItem>
                  <SelectItem value="CA">Canada</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel for="line1">Address line 1</FieldLabel>
              <Input id="line1" autocomplete="address-line1" required />
            </Field>
            <Field>
              <FieldLabel for="line2">Address line 2</FieldLabel>
              <Input id="line2" autocomplete="address-line2" placeholder="Apartment, suite, floor" />
            </Field>
            <Row :gutter="3">
              <Col :span="12" :md="showState ? 4 : 6">
                <Field>
                  <FieldLabel for="city">City</FieldLabel>
                  <Input id="city" autocomplete="address-level2" required />
                </Field>
              </Col>
              <Col v-if="showState" :span="12" :md="4">
                <Field>
                  <FieldLabel for="state">State</FieldLabel>
                  <Input id="state" autocomplete="address-level1" required />
                </Field>
              </Col>
              <Col :span="12" :md="showState ? 4 : 6">
                <Field>
                  <FieldLabel for="postal">{{ postalLabel }}</FieldLabel>
                  <Input id="postal" autocomplete="postal-code" required />
                </Field>
              </Col>
            </Row>
          </FieldGroup>
          <Button type="submit" class="align-self-start">Save and continue</Button>
        </form>
      </CardContent>
    </Card>
  </main>
</template>
