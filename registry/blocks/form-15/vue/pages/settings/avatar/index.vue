<script setup lang="ts">
import { ref } from "vue";
import { Upload } from "@lucide/vue";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { Image } from "@/components/ui/image";

const src = ref("/placeholder.svg");
const zoom = ref(1.1);
const saved = ref(false);
const inputRef = ref<HTMLInputElement>();

function onZoom(value: number | undefined) {
  if (value !== undefined) zoom.value = value;
}

function onChange(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  src.value = url;
  saved.value = false;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Profile photo</h1>
      <p class="fg-3 mb-0">Crop with the circle, then zoom before saving.</p>
    </header>

    <div :class="$style.stage">
      <Image fluid :src="src" alt="" :class="$style.image" :style="{ transform: `scale(${zoom})` }" />
      <div :class="$style.frame" aria-hidden="true" />
    </div>

    <Field>
      <FieldLabel for="zoom">Zoom ({{ zoom.toFixed(1) }}x)</FieldLabel>
      <Slider id="zoom" :min="1" :max="2" :step="0.05" :model-value="zoom" @update:model-value="onZoom" />
    </Field>

    <div class="d-flex align-items-center gap-3">
      <Avatar style="width: 3rem; height: 3rem">
        <AvatarImage :src="src" alt="Preview" :style="{ transform: `scale(${zoom})` }" />
        <AvatarFallback>AC</AvatarFallback>
      </Avatar>
      <p class="small fg-3 mb-0">Live preview at avatar size.</p>
    </div>

    <div class="d-flex flex-wrap gap-2">
      <Button type="button" variant="outline" @click="inputRef?.click()">
        <Upload :size="14" aria-hidden="true" />
        Choose image
      </Button>
      <Button type="button" @click="saved = true">Save photo</Button>
      <input ref="inputRef" type="file" accept="image/*" class="d-none" @change="onChange">
    </div>

    <p v-if="saved" class="small mb-0" role="status">Photo saved for your profile.</p>
  </main>
</template>

<style module>
@layer custom {
  .stage {
    position: relative;
    width: 100%;
    aspect-ratio: 1;
    max-width: 18rem;
    margin-inline: auto;
    overflow: hidden;
    border-radius: var(--radius);
    background: var(--bg-1);
    border: 1px solid var(--border);
  }

  .image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform-origin: center;
  }

  .frame {
    pointer-events: none;
    position: absolute;
    inset: 12%;
    border-radius: 9999px;
    box-shadow: 0 0 0 9999px color-mix(in oklab, var(--background) 55%, transparent);
    border: 2px solid var(--background);
  }
}
</style>
