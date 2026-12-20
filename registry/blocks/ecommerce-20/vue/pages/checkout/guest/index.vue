<script setup lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const mode = ref<"guest" | "express" | null>(null);

const expressStyle = computed(() =>
  mode.value === "express" ? { outline: "2px solid var(--foreground)", outlineOffset: "2px" } : undefined,
);

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header class="border-bottom pb-4">
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Checkout</h1>
      <p class="fg-3 mb-0">No account required.</p>
    </header>

    <div class="d-flex flex-column gap-2">
      <p class="small fg-3 mb-0 text-uppercase" style="letter-spacing: 0.06em">Express pay</p>
      <div class="d-grid gap-2">
        <Button type="button" variant="outline" :style="expressStyle" @click="mode = 'express'">Pay with Apple Pay</Button>
        <Button type="button" variant="outline" :style="expressStyle" @click="mode = 'express'">Pay with Google Pay</Button>
      </div>
      <p v-if="mode === 'express'" class="fg-3 small mb-0" role="status">
        Express pay sheet would open here in a live storefront.
      </p>
    </div>

    <div class="d-flex align-items-center gap-3">
      <Separator class="w-auto flex-grow-1" />
      <span class="fg-3 small text-nowrap">or continue as guest</span>
      <Separator class="w-auto flex-grow-1" />
    </div>

    <form class="d-flex flex-column gap-3" @submit.prevent="mode = 'guest'">
      <Field>
        <FieldLabel for="guest-email">Email</FieldLabel>
        <Input id="guest-email" type="email" required autocomplete="email" />
        <FieldDescription>Order updates go here. You can create an account later.</FieldDescription>
      </Field>
      <Button type="submit">Continue as guest</Button>
    </form>

    <p v-if="mode === 'guest'" class="fg-3 small mb-0" role="status">Guest checkout continues to shipping.</p>

    <p class="small mb-0">
      Already shopping with us?
      <a href="#">Sign in</a>
    </p>
  </main>
</template>
