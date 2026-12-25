<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const joined = ref(false);
</script>

<template>
  <section class="px-7 py-11">
    <p class="fg-3 small mb-2">June cohort</p>
    <h2 class="mb-3" style="font-size: clamp(2.5rem, 6vw, 4rem); letter-spacing: -0.05em; line-height: 0.95">
      {{ joined ? "You are 1,284" : "1,283 people are ahead" }}
    </h2>
    <p class="mb-4" style="max-width: 28rem">
      {{
        joined
          ? "We write once, when a seat is ready. That note is the only one from this list."
          : "Leave an address. The note says how to claim the seat, and nothing before it."
      }}
    </p>
    <Button v-if="joined" type="button" variant="outline" @click="joined = false">Use a different address</Button>
    <form v-else class="d-flex flex-column gap-3" style="max-width: 22rem" @submit.prevent="joined = true">
      <Field>
        <FieldLabel for="waitlist-email">Email</FieldLabel>
        <Input id="waitlist-email" type="email" required autocomplete="email" placeholder="amina@acme.com" />
      </Field>
      <Button type="submit" class="align-self-start">Join the list</Button>
    </form>
  </section>
</template>
