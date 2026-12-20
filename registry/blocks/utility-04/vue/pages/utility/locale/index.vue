<script setup lang="ts">
import { ref, watch } from "vue";
import { Globe2 } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const region = ref("ke");
const language = ref("en");
const currency = ref("kes");
const saved = ref(false);

// Any change clears the saved note until the form is saved again.
watch([region, language, currency], () => {
  saved.value = false;
});
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 36rem">
    <header class="mb-5 border-bottom pb-4">
      <p class="fg-3 small mb-1 d-inline-flex align-items-center gap-2">
        <Globe2 :size="14" aria-hidden="true" />
        Locale
      </p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Region, language, currency</h1>
      <p class="fg-3 mb-0">Prices, formats, and copy follow these three choices.</p>
    </header>

    <form class="d-flex flex-column gap-4" @submit.prevent="saved = true">
      <FieldGroup>
        <Field>
          <FieldLabel for="locale-region">Region</FieldLabel>
          <NativeSelect id="locale-region" v-model="region">
            <NativeSelectOption value="ke">Kenya</NativeSelectOption>
            <NativeSelectOption value="ng">Nigeria</NativeSelectOption>
            <NativeSelectOption value="za">South Africa</NativeSelectOption>
            <NativeSelectOption value="gb">United Kingdom</NativeSelectOption>
            <NativeSelectOption value="us">United States</NativeSelectOption>
          </NativeSelect>
          <FieldDescription>Controls tax rules and shipping defaults.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel for="locale-language">Language</FieldLabel>
          <NativeSelect id="locale-language" v-model="language">
            <NativeSelectOption value="en">English</NativeSelectOption>
            <NativeSelectOption value="sw">Swahili</NativeSelectOption>
            <NativeSelectOption value="fr">French</NativeSelectOption>
            <NativeSelectOption value="pt">Portuguese</NativeSelectOption>
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel for="locale-currency">Currency</FieldLabel>
          <NativeSelect id="locale-currency" v-model="currency">
            <NativeSelectOption value="kes">KES · Kenyan shilling</NativeSelectOption>
            <NativeSelectOption value="ngn">NGN · Nigerian naira</NativeSelectOption>
            <NativeSelectOption value="zar">ZAR · South African rand</NativeSelectOption>
            <NativeSelectOption value="gbp">GBP · Pound sterling</NativeSelectOption>
            <NativeSelectOption value="usd">USD · US dollar</NativeSelectOption>
          </NativeSelect>
        </Field>
      </FieldGroup>

      <div class="d-flex align-items-center gap-3">
        <Button type="submit">Save preferences</Button>
        <span v-if="saved" class="fg-3 small" role="status">
          Saved · {{ region.toUpperCase() }} / {{ language }} / {{ currency.toUpperCase() }}
        </span>
      </div>
    </form>
  </main>
</template>
