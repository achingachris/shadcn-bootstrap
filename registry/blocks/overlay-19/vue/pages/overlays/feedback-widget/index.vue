<script setup lang="ts">
import { ref } from "vue";
import { MessageSquarePlus } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";

const categories = ["Bug", "Idea", "Question"] as const;

const category = ref<(typeof categories)[number]>("Idea");
const message = ref("");
const sent = ref(false);

function onSubmit() {
  if (!message.value.trim()) return;
  sent.value = true;
  message.value = "";
  const popover = document.getElementById("overlay-19-feedback");
  if (popover && "hidePopover" in popover) {
    (popover as HTMLElement & { hidePopover: () => void }).hidePopover();
  }
}
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 40rem">
      <p class="fg-3 small mb-2">App · Billing</p>
      <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Invoices</h1>
      <p class="fg-3 mb-5">Page backdrop for the floating feedback widget in the corner.</p>
      <div class="border rounded-3 p-5">
        <p class="mb-1 fw-medium">March 2026</p>
        <p class="fg-3 small mb-0">$420.00 · Paid · Team plan</p>
      </div>
      <p v-if="sent" class="small mt-4 mb-0">Thanks. We read every note within two business days.</p>
    </div>

    <div :class="$style.fab">
      <Popover id="overlay-19-feedback">
        <PopoverTrigger :as="Button" aria-label="Send feedback">
          <MessageSquarePlus :size="15" aria-hidden="true" />
          Feedback
        </PopoverTrigger>
        <PopoverContent side="top" align="end" style="width: 18rem">
          <PopoverHeader>
            <PopoverTitle>Send feedback</PopoverTitle>
            <PopoverDescription>Pick a category, then tell us what happened.</PopoverDescription>
          </PopoverHeader>
          <form class="d-flex flex-column gap-3" @submit.prevent="onSubmit">
            <Field>
              <FieldLabel>Category</FieldLabel>
              <div class="d-flex flex-wrap gap-2" role="group" aria-label="Category">
                <Button
                  v-for="item in categories"
                  :key="item"
                  type="button"
                  size="sm"
                  :variant="category === item ? 'default' : 'outline'"
                  @click="category = item"
                >
                  {{ item }}
                </Button>
              </div>
            </Field>
            <Field>
              <FieldLabel for="feedback-message">Message</FieldLabel>
              <Textarea
                id="feedback-message"
                v-model="message"
                :rows="4"
                placeholder="What should we improve?"
                required
              />
            </Field>
            <Button type="submit" size="sm">Send</Button>
          </form>
        </PopoverContent>
      </Popover>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .fab {
    position: fixed;
    right: 1.25rem;
    bottom: 1.25rem;
    z-index: 1020;
  }
}
</style>
