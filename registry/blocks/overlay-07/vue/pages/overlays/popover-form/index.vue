<script setup lang="ts">
import { ref } from "vue";
import { Tag } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";

const labels = ref(["Billing", "Q1"]);
const value = ref("");

function addLabel() {
  const next = value.value.trim();
  if (!next || labels.value.includes(next)) return;
  labels.value = [...labels.value, next];
  value.value = "";
  const popover = document.getElementById("overlay-07-label");
  if (popover && "hidePopover" in popover) popover.hidePopover();
}
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 28rem">
      <p class="fg-3 small mb-2">Board · Card</p>
      <article class="border rounded-3 p-5">
        <h1 class="h5 mb-2" style="letter-spacing: -0.02em">Export invoices as CSV</h1>
        <p class="fg-3 small mb-4">Assigned to Amina · Due Friday</p>

        <div class="d-flex flex-wrap align-items-center gap-2 mb-4">
          <span v-for="label in labels" :key="label" class="border rounded-pill px-3 py-1 small">{{ label }}</span>
          <Popover id="overlay-07-label">
            <PopoverTrigger :as="Button" size="sm" variant="outline">
              <Tag :size="14" aria-hidden="true" />
              Add label
            </PopoverTrigger>
            <PopoverContent side="bottom" align="start" style="width: 16rem">
              <PopoverHeader>
                <PopoverTitle>New label</PopoverTitle>
                <PopoverDescription>Shown on the card and in filters.</PopoverDescription>
              </PopoverHeader>
              <form class="d-flex flex-column gap-3" @submit.prevent="addLabel">
                <Field>
                  <FieldLabel for="label-name">Label name</FieldLabel>
                  <Input id="label-name" v-model="value" placeholder="Priority" autocomplete="off" />
                </Field>
                <Button type="submit" size="sm" class="align-self-start">Add label</Button>
              </form>
            </PopoverContent>
          </Popover>
        </div>

        <p class="small mb-0 border-top pt-4">
          Description stays on the card. Use the popover when you only need a quick field.
        </p>
      </article>
    </div>
  </main>
</template>
