<script setup lang="ts">
import { ref } from "vue";
import { ImagePlus, Star, X } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const rating = ref(0);
const hover = ref(0);
const photos = ref<string[]>([]);
const sent = ref(false);
const fileRef = ref<HTMLInputElement | null>(null);

function onFiles(files: FileList | null) {
  if (!files) return;
  const next = Array.from(files)
    .slice(0, Math.max(0, 3 - photos.value.length))
    .map((file) => file.name);
  photos.value = [...photos.value, ...next];
}

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  onFiles(input.files);
  input.value = "";
}

function onSubmit() {
  if (rating.value === 0) return;
  sent.value = true;
}
</script>

<template>
  <main v-if="sent" class="p-4 md:p-7 mx-auto" style="max-width: 32rem">
    <div class="border-top pt-4 d-flex flex-column gap-3">
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Thanks for the review</h1>
      <p class="fg-3 mb-0">It will appear on the product page after a short check.</p>
      <Button type="button" variant="outline" class="align-self-start" @click="sent = false">Write another</Button>
    </div>
  </main>

  <main v-else class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Boxy linen shirt</p>
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Write a review</h1>
    </header>

    <form class="d-flex flex-column gap-4" @submit.prevent="onSubmit">
      <Field>
        <FieldLabel id="rating-label">Rating</FieldLabel>
        <div class="d-flex gap-1" role="radiogroup" aria-labelledby="rating-label">
          <button
            v-for="value in 5"
            :key="value"
            type="button"
            role="radio"
            :aria-checked="rating === value"
            :aria-label="`${value} star${value === 1 ? '' : 's'}`"
            class="btn btn-text p-1"
            @mouseenter="hover = value"
            @mouseleave="hover = 0"
            @focus="hover = value"
            @blur="hover = 0"
            @click="rating = value"
          >
            <Star :size="22" :fill="(hover || rating) >= value ? 'currentColor' : 'none'" aria-hidden="true" />
          </button>
        </div>
        <FieldDescription v-if="rating === 0">Select a star rating to continue.</FieldDescription>
      </Field>

      <FieldGroup>
        <Field>
          <FieldLabel for="review-title">Title</FieldLabel>
          <Input id="review-title" name="title" required maxlength="80" placeholder="Sum it up in a few words" />
        </Field>
        <Field>
          <FieldLabel for="review-body">Review</FieldLabel>
          <Textarea id="review-body" name="body" required :rows="5" placeholder="Fit, fabric, and how you wear it" />
        </Field>
      </FieldGroup>

      <Field>
        <FieldLabel>Photos</FieldLabel>
        <FieldDescription>Optional. Up to 3 images.</FieldDescription>
        <!-- The Add photo button opens it, so it stays out of the tab order and the accessibility tree. -->
        <input ref="fileRef" type="file" accept="image/*" multiple class="visually-hidden" tabindex="-1" aria-hidden="true" @change="onFileChange">
        <div class="d-flex flex-wrap gap-2 mt-2">
          <div v-for="name in photos" :key="name" class="border d-flex align-items-center gap-2 px-2 py-1 small">
            <span class="text-truncate" style="max-inline-size: 8rem">{{ name }}</span>
            <button
              type="button"
              class="btn btn-text p-0"
              :aria-label="`Remove ${name}`"
              @click="photos = photos.filter((item) => item !== name)"
            >
              <X :size="14" aria-hidden="true" />
            </button>
          </div>
          <Button v-if="photos.length < 3" type="button" variant="outline" size="sm" @click="fileRef?.click()">
            <ImagePlus :size="14" aria-hidden="true" />
            Add photo
          </Button>
        </div>
      </Field>

      <Button type="submit" :disabled="rating === 0" class="align-self-start">Submit review</Button>
    </form>
  </main>
</template>
