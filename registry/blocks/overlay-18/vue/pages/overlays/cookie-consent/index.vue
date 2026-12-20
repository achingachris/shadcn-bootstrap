<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";

const visible = ref(true);
const analytics = ref(true);
const marketing = ref(false);

function acceptAll() {
  analytics.value = true;
  marketing.value = true;
  visible.value = false;
}
</script>

<template>
  <main class="min-vh-100">
    <div
      class="px-7 py-11"
      style="background: linear-gradient(180deg, color-mix(in oklch, var(--foreground) 4%, transparent), transparent)"
    >
      <div class="mx-auto" style="max-width: 40rem">
        <p class="fg-3 small mb-2">Acme</p>
        <h1 class="mb-3" style="letter-spacing: -0.04em; font-size: clamp(2rem, 4vw, 2.75rem)">
          Ship product updates without the noise.
        </h1>
        <p class="fg-3 mb-5" style="max-width: 30rem">
          Marketing page backdrop for the consent banner. Essential cookies stay on; the rest are optional.
        </p>
        <Button>Start free trial</Button>
      </div>
    </div>

    <div v-if="visible" :class="$style.banner" role="dialog" aria-labelledby="cookie-title" aria-describedby="cookie-desc">
      <h2 id="cookie-title" class="h6 mb-2">Cookies on this site</h2>
      <p id="cookie-desc" class="small fg-3 mb-4">
        We use essential cookies to keep you signed in. Analytics and marketing cookies are optional.
      </p>
      <div class="d-flex flex-wrap gap-2">
        <Button size="sm" @click="acceptAll">Accept all</Button>
        <Button size="sm" variant="outline" @click="visible = false">Essential only</Button>
        <Dialog id="overlay-18-prefs">
          <DialogTrigger :as="Button" size="sm" variant="ghost">Preferences</DialogTrigger>
          <DialogContent style="width: min(100%, 26rem)">
            <DialogHeader>
              <DialogTitle>Cookie preferences</DialogTitle>
              <DialogDescription>Essential cookies cannot be turned off.</DialogDescription>
            </DialogHeader>
            <div class="d-flex flex-column gap-4">
              <Field orientation="horizontal">
                <Checkbox id="cookie-essential" :model-value="true" disabled />
                <div>
                  <FieldLabel for="cookie-essential">Essential</FieldLabel>
                  <FieldDescription>Session, security, and load balancing.</FieldDescription>
                </div>
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="cookie-analytics" v-model="analytics" />
                <div>
                  <Label for="cookie-analytics">Analytics</Label>
                  <FieldDescription>Helps us see which docs pages are useful.</FieldDescription>
                </div>
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="cookie-marketing" v-model="marketing" />
                <div>
                  <Label for="cookie-marketing">Marketing</Label>
                  <FieldDescription>Used for retargeting on partner sites.</FieldDescription>
                </div>
              </Field>
            </div>
            <DialogFooter>
              <DialogClose :as="Button" type="button" @click="visible = false">Save preferences</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
    <div v-else class="position-fixed bottom-0 end-0 m-4">
      <Button size="sm" variant="outline" @click="visible = true">Show cookie banner</Button>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .banner {
    position: fixed;
    inset-inline: 1rem;
    bottom: 1rem;
    z-index: 1030;
    max-width: 36rem;
    margin-inline: auto;
    right: 1rem;
    left: 1rem;
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) + 4px);
    background: var(--background);
    padding: 1.25rem 1.25rem 1rem;
    box-shadow: 0 12px 40px color-mix(in oklch, var(--foreground) 12%, transparent);
  }

  @media (width >= 768px) {
    .banner {
      inset-inline: auto;
      right: 1.5rem;
      left: auto;
      margin-inline: 0;
      width: min(100%, 24rem);
    }
  }
}
</style>
