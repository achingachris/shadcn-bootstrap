<script setup lang="ts">
import { nextTick, ref, useTemplateRef, watch, type ComponentPublicInstance } from "vue";
import { Check, Pencil, X } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// The React block defines this part in its page file; a Vue SFC holds one component, so it has its own file.
const props = defineProps<{ label: string; value: string }>();
const emit = defineEmits<{ save: [next: string] }>();

const editing = ref(false);
const draft = ref(props.value);
const input = useTemplateRef<ComponentPublicInstance>("input");

// On entering edit mode (or when the value changes while editing), start from the saved value and select it.
watch([editing, () => props.value], async ([isEditing]) => {
  if (!isEditing) return;
  draft.value = props.value;
  await nextTick();
  const el = input.value?.$el as HTMLInputElement | undefined;
  el?.focus();
  el?.select();
});

function save() {
  emit("save", draft.value.trim());
  editing.value = false;
}

function cancel() {
  draft.value = props.value;
  editing.value = false;
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Enter") {
    event.preventDefault();
    save();
  }
  if (event.key === "Escape") {
    event.preventDefault();
    cancel();
  }
}

function setDraft(value: string | number | undefined) {
  draft.value = String(value ?? "");
}
</script>

<template>
  <div v-if="!editing" class="d-flex align-items-center justify-content-between gap-3 py-3 border-bottom">
    <div>
      <p class="small fg-3 mb-1">{{ props.label }}</p>
      <p class="mb-0 fw-medium">
        <template v-if="props.value">{{ props.value }}</template>
        <span v-else class="fg-3 fw-normal">Empty</span>
      </p>
    </div>
    <Button type="button" size="sm" variant="ghost" :aria-label="`Edit ${props.label}`" @click="editing = true">
      <Pencil :size="14" aria-hidden="true" />
    </Button>
  </div>

  <div v-else class="py-3 border-bottom">
    <p class="small fg-3 mb-2">{{ props.label }}</p>
    <div class="d-flex align-items-center gap-2">
      <Input
        ref="input"
        :aria-label="props.label"
        :model-value="draft"
        @update:model-value="setDraft"
        @keydown="onKeydown"
      />
      <Button type="button" size="sm" aria-label="Save" @click="save">
        <Check :size="14" aria-hidden="true" />
      </Button>
      <Button type="button" size="sm" variant="outline" aria-label="Cancel" @click="cancel">
        <X :size="14" aria-hidden="true" />
      </Button>
    </div>
    <p class="small fg-3 mb-0 mt-2">Enter to save · Escape to cancel</p>
  </div>
</template>
