<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const sent = ref(false);
</script>

<template>
  <section class="px-7 py-11">
    <div class="d-flex flex-column lg:flex-row align-items-start justify-content-between gap-4 border-top pt-4">
      <div style="max-width: 22rem">
        <h2 class="h3 mb-2">A letter on the first Monday</h2>
        <p class="mb-0">One email a month. No product pitches. Leave any time from the letter itself.</p>
      </div>
      <div v-if="sent">
        <p class="fw-medium mb-2">You are on the list.</p>
        <Button type="button" variant="outline" @click="sent = false">Use a different address</Button>
      </div>
      <form v-else class="d-flex flex-column gap-3" style="min-width: min(100%, 22rem)" @submit.prevent="sent = true">
        <Field>
          <FieldLabel for="letter">Email</FieldLabel>
          <Input id="letter" type="email" required autocomplete="email" placeholder="amina@acme.com" />
        </Field>
        <Button type="submit" class="align-self-start">Subscribe</Button>
      </form>
    </div>
  </section>
</template>
