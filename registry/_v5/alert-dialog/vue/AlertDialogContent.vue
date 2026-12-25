<script setup lang="ts">
import { inject } from "vue";
import { DialogContent } from "@/components/ui/dialog";
import { alertDialogKey } from "./utils";

// data-bs-backdrop="static": a click outside doesn't close it. Escape, Cancel and Action do.
const props = withDefaults(defineProps<{ size?: "default" | "sm" }>(), { size: "default" });
const dialog = inject(alertDialogKey, null);
</script>

<template>
  <DialogContent
    :id="dialog?.id.value"
    data-slot="alert-dialog-content"
    :data-size="props.size"
    role="alertdialog"
    data-bs-backdrop="static"
    :show-close-button="false"
    :class="['alert-dialog', { 'modal-sm': props.size === 'sm' }]"
  >
    <slot />
  </DialogContent>
</template>
