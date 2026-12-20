<script setup lang="ts">
import { computed, ref } from "vue";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const countries = [
  { id: "KE", dial: "+254", mask: "xxx xxx xxx", example: "712 345 678" },
  { id: "US", dial: "+1", mask: "(xxx) xxx-xxxx", example: "(415) 555-0132" },
  { id: "GB", dial: "+44", mask: "xxxx xxx xxx", example: "7911 123 456" },
  { id: "NG", dial: "+234", mask: "xxx xxx xxxx", example: "803 123 4567" },
];

function formatNational(digits: string, mask: string) {
  let index = 0;
  let out = "";
  for (const char of mask) {
    if (char === "x") {
      if (index >= digits.length) break;
      out += digits[index++];
    } else if (index < digits.length) {
      out += char;
    }
  }
  return out;
}

const countryId = ref("KE");
const digits = ref("");
const saved = ref(false);

const country = computed(() => countries.find((item) => item.id === countryId.value) ?? countries[0]);
const display = computed(() => formatNational(digits.value, country.value.mask));
const e164 = computed(() => (digits.value ? `${country.value.dial}${digits.value}` : ""));

function setCountry(value: string | undefined) {
  if (value === undefined) return;
  countryId.value = value;
  digits.value = "";
  saved.value = false;
}

function setPhone(value: string | number | undefined) {
  digits.value = String(value ?? "")
    .replace(/\D/g, "")
    .slice(0, country.value.mask.split("x").length - 1);
  saved.value = false;
}

// The field is controlled, as in React: it always shows the formatted number. When a keystroke
// leaves the digits as they were (a letter, say), nothing re-renders, so put the text back here.
// Runs after the v-model update.
function keepDisplay(event: Event) {
  const el = event.target as HTMLInputElement;
  if (el.value !== display.value) el.value = display.value;
}

function save() {
  if (digits.value.length >= 7) saved.value = true;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Phone number</h1>
      <p class="fg-3 mb-0">Country code first, then a formatted national number.</p>
    </header>

    <form class="d-flex flex-column gap-4" @submit.prevent="save">
      <Field>
        <FieldLabel for="phone">Mobile</FieldLabel>
        <InputGroup>
          <InputGroupAddon class="p-0 border-0">
            <Select :model-value="countryId" @update:model-value="setCountry">
              <SelectTrigger aria-label="Country code" class="border-0 rounded-0">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem v-for="item in countries" :key="item.id" :value="item.id">{{ item.id }} {{ item.dial }}</SelectItem>
              </SelectContent>
            </Select>
          </InputGroupAddon>
          <Input
            id="phone"
            inputmode="tel"
            autocomplete="tel-national"
            :placeholder="country.example"
            :model-value="display"
            required
            @update:model-value="setPhone"
            @input="keepDisplay"
          />
        </InputGroup>
        <FieldDescription>Stored as E.164: {{ e164 || "not set yet" }}</FieldDescription>
      </Field>

      <Button type="submit" class="align-self-start" :disabled="digits.length < 7">Save phone</Button>
    </form>

    <p v-if="saved" class="small mb-0" role="status">Saved {{ e164 }}.</p>
  </main>
</template>
