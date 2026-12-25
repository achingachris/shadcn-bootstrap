<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

const items = [
  { id: "1", name: "Linen overshirt", meta: "Sand · M" },
  { id: "2", name: "Canvas tote", meta: "Natural" },
];

const selected = ref<string[]>(["1"]);
const method = ref("refund");
const submitted = ref(false);

function toggle(id: string) {
  selected.value = selected.value.includes(id)
    ? selected.value.filter((item) => item !== id)
    : [...selected.value, id];
}

function onSubmit() {
  if (selected.value.length === 0) return;
  submitted.value = true;
}
</script>

<template>
  <main v-if="submitted" class="p-4 md:p-7 mx-auto" style="max-width: 32rem">
    <div class="border-top pt-4 d-flex flex-column gap-3">
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Return requested</h1>
      <p class="fg-3 mb-0">Print the label in your email and drop the parcel at any DHL point.</p>
      <Button type="button" variant="outline" class="align-self-start" @click="submitted = false">
        Edit request
      </Button>
    </div>
  </main>

  <main v-else class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Order ACM-48291</p>
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Return or refund</h1>
    </header>

    <form class="d-flex flex-column gap-4" @submit.prevent="onSubmit">
      <fieldset class="border-0 p-0 m-0 d-flex flex-column gap-2">
        <legend class="h6 mb-2">Items to return</legend>
        <div v-for="item in items" :key="item.id" class="d-flex align-items-center gap-2 border p-3">
          <Checkbox
            :id="`return-${item.id}`"
            :model-value="selected.includes(item.id)"
            @update:model-value="toggle(item.id)"
          />
          <Label :for="`return-${item.id}`" class="flex-grow-1">
            <span class="d-block fw-medium">{{ item.name }}</span>
            <span class="fg-3 small">{{ item.meta }}</span>
          </Label>
        </div>
        <FieldDescription v-if="selected.length === 0" class="fg-danger">Select at least one item.</FieldDescription>
      </fieldset>

      <Field>
        <FieldLabel for="return-reason">Reason</FieldLabel>
        <NativeSelect id="return-reason" required>
          <NativeSelectOption value="fit" selected>Does not fit</NativeSelectOption>
          <NativeSelectOption value="quality">Quality issue</NativeSelectOption>
          <NativeSelectOption value="wrong">Wrong item sent</NativeSelectOption>
          <NativeSelectOption value="other">Other</NativeSelectOption>
        </NativeSelect>
      </Field>

      <Field>
        <FieldLabel for="return-notes">Notes</FieldLabel>
        <Textarea id="return-notes" :rows="3" placeholder="Optional details for the warehouse team" />
      </Field>

      <div>
        <p class="h6 mb-2">Resolution</p>
        <RadioGroup v-model="method" name="resolution" class="d-flex flex-column gap-2">
          <div class="radio-group-item">
            <RadioGroupItem id="method-refund" value="refund" />
            <Label for="method-refund">Refund to original payment</Label>
          </div>
          <div class="radio-group-item">
            <RadioGroupItem id="method-exchange" value="exchange" />
            <Label for="method-exchange">Exchange for another size</Label>
          </div>
          <div class="radio-group-item">
            <RadioGroupItem id="method-store" value="store" />
            <Label for="method-store">Store credit</Label>
          </div>
        </RadioGroup>
      </div>

      <Button type="submit" :disabled="selected.length === 0" class="align-self-start">Submit return</Button>
    </form>
  </main>
</template>
