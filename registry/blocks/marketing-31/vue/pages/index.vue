<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const told = ref(false);
</script>

<template>
  <section class="d-flex min-vh-100 flex-column justify-content-between px-7 py-11">
    <p class="mb-0 fw-medium">Acme</p>
    <div>
      <p class="fg-3 mb-2">Spring 2027</p>
      <h1 class="mb-4" style="font-size: clamp(3rem, 8vw, 6rem); letter-spacing: -0.06em; line-height: 0.9">
        Not open yet.
      </h1>
      <div v-if="told">
        <p class="mb-3">We will write when the door opens.</p>
        <Button type="button" variant="outline" @click="told = false">Use a different address</Button>
      </div>
      <form v-else class="d-flex flex-column gap-3" style="max-width: 22rem" @submit.prevent="told = true">
        <Field>
          <FieldLabel for="soon-email">Email</FieldLabel>
          <Input id="soon-email" type="email" required autocomplete="email" placeholder="amina@acme.com" />
        </Field>
        <Button type="submit" class="align-self-start">Tell me</Button>
      </form>
    </div>
  </section>
</template>
