<script setup lang="ts">
import { ref, watch } from "vue";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";

const textSize = ref(100);
const contrast = ref(false);
const reduceMotion = ref(false);
const saved = ref(false);

// Any change clears the saved note until the settings are saved again.
watch([textSize, contrast, reduceMotion], () => {
  saved.value = false;
});
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 40rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Accessibility</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Reading and motion</h1>
      <p class="fg-3 mb-0">Adjust text size, contrast, and animation for this device.</p>
    </header>

    <div class="d-flex flex-column gap-4">
      <Field>
        <FieldLabel for="a11y-text">Text size · {{ textSize }}%</FieldLabel>
        <Slider id="a11y-text" v-model="textSize" :min="90" :max="140" :step="5" />
        <FieldDescription>Applies to body copy in the preview below.</FieldDescription>
      </Field>

      <div class="d-flex align-items-center justify-content-between gap-3 border-top pt-4">
        <div>
          <p id="a11y-contrast" class="mb-0 fw-medium">Higher contrast</p>
          <p class="fg-3 small mb-0">Invert the preview surface for stronger type contrast.</p>
        </div>
        <Switch v-model="contrast" aria-labelledby="a11y-contrast" />
      </div>

      <div class="d-flex align-items-center justify-content-between gap-3 border-top pt-4">
        <div>
          <p id="a11y-motion" class="mb-0 fw-medium">Reduce motion</p>
          <p class="fg-3 small mb-0">Turn off short transitions in the preview.</p>
        </div>
        <Switch v-model="reduceMotion" aria-labelledby="a11y-motion" />
      </div>
    </div>

    <section
      :class="[$style.preview, { [$style.previewContrast]: contrast, [$style.previewMotionOff]: reduceMotion }]"
      :style="{ fontSize: `${textSize}%` }"
      aria-label="Preview"
    >
      <h2 class="h5 mb-2" style="letter-spacing: -0.02em">Sample paragraph</h2>
      <p class="mb-0">
        Reviews, invoices, and status updates should stay readable at every size. Motion stays short when it is on.
      </p>
    </section>

    <div class="d-flex align-items-center gap-3">
      <Button type="button" @click="saved = true">Save settings</Button>
      <span v-if="saved" class="fg-3 small" role="status">Saved for this device.</span>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .preview {
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 1.25rem;
    transition: transform 180ms ease, filter 180ms ease;
  }

  .previewMotionOff {
    transition: none;
  }

  .previewContrast {
    background: var(--foreground);
    color: var(--background);
  }

  .previewContrast :is(h2, p) {
    color: inherit;
  }
}
</style>
