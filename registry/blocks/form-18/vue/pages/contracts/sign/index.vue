<script setup lang="ts">
import { onMounted, ref } from "vue";
import { Eraser } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const canvas = ref<HTMLCanvasElement>();
let drawing = false;
const typed = ref("");
const hasInk = ref(false);
const saved = ref(false);

onMounted(() => {
  const el = canvas.value;
  if (!el) return;
  const ratio = window.devicePixelRatio || 1;
  const rect = el.getBoundingClientRect();
  el.width = rect.width * ratio;
  el.height = rect.height * ratio;
  const ctx = el.getContext("2d");
  if (!ctx) return;
  ctx.scale(ratio, ratio);
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.strokeStyle = "currentColor";
});

function point(event: PointerEvent) {
  const el = canvas.value;
  if (!el) return { x: 0, y: 0 };
  const rect = el.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function onPointerDown(event: PointerEvent) {
  const ctx = canvas.value?.getContext("2d");
  if (!ctx) return;
  drawing = true;
  const { x, y } = point(event);
  ctx.beginPath();
  ctx.moveTo(x, y);
  (event.currentTarget as HTMLCanvasElement).setPointerCapture(event.pointerId);
}

function onPointerMove(event: PointerEvent) {
  if (!drawing) return;
  const ctx = canvas.value?.getContext("2d");
  if (!ctx) return;
  const { x, y } = point(event);
  ctx.lineTo(x, y);
  ctx.stroke();
  hasInk.value = true;
}

function onPointerUp() {
  drawing = false;
}

function clear() {
  const el = canvas.value;
  const ctx = el?.getContext("2d");
  if (!el || !ctx) return;
  ctx.clearRect(0, 0, el.width, el.height);
  hasInk.value = false;
  saved.value = false;
}

function onTyped(value: string | number | undefined) {
  typed.value = String(value ?? "");
  saved.value = false;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 32rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Sign the agreement</h1>
      <p class="fg-3 mb-0">Draw with a pointer, or type your name instead.</p>
    </header>

    <Tabs default-value="draw">
      <TabsList>
        <TabsTrigger value="draw">Draw</TabsTrigger>
        <TabsTrigger value="type">Type</TabsTrigger>
      </TabsList>
      <TabsContent value="draw" class="d-flex flex-column gap-3 pt-3">
        <canvas
          ref="canvas"
          :class="$style.pad"
          aria-label="Signature pad"
          @pointerdown="onPointerDown"
          @pointermove="onPointerMove"
          @pointerup="onPointerUp"
        />
        <Button type="button" variant="outline" class="align-self-start" @click="clear">
          <Eraser :size="14" aria-hidden="true" />
          Clear
        </Button>
      </TabsContent>
      <TabsContent value="type" class="d-flex flex-column gap-3 pt-3">
        <Field>
          <FieldLabel for="typed-name">Full legal name</FieldLabel>
          <Input id="typed-name" :model-value="typed" autocomplete="name" @update:model-value="onTyped" />
        </Field>
        <div :class="$style.typed" aria-hidden="true">{{ typed || "Your name" }}</div>
      </TabsContent>
    </Tabs>

    <Button type="button" class="align-self-start" :disabled="!hasInk && !typed.trim()" @click="saved = true">
      Apply signature
    </Button>
    <p v-if="saved" class="small mb-0" role="status">Signature applied to the document.</p>
  </main>
</template>

<style module>
@layer custom {
  .pad {
    width: 100%;
    height: 12rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--background);
    touch-action: none;
    cursor: crosshair;
  }

  .typed {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 2rem;
    min-height: 12rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    letter-spacing: 0.02em;
  }
}
</style>
