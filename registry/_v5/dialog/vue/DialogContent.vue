<script setup lang="ts">
import { computed, inject, useAttrs } from "vue";
import DialogPortal from "./DialogPortal.vue";
import { dialogKey } from "./utils";

// `id`, `role`, aria-* and data-bs-* go to the .modal, everything else (such as a class or a width)
// to the box in it, .modal-content.
defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps<{ id?: string; showCloseButton?: boolean }>(), { showCloseButton: true });
const attrs = useAttrs();
const dialog = inject(dialogKey, null);
const id = computed(() => props.id ?? dialog?.id.value);

const isModalAttr = ([name]: [string, unknown]) => /^(role$|aria-|data-bs-)/.test(name);
const modalAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(isModalAttr)));
const contentAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter((attr) => !isModalAttr(attr))));
</script>

<template>
  <DialogPortal
    :id="id"
    class="modal fade"
    :aria-labelledby="id ? `${id}-title` : undefined"
    :aria-describedby="id ? `${id}-description` : undefined"
    v-bind="modalAttrs"
  >
    <div class="modal-dialog modal-dialog-centered modal-dialog-auto">
      <div data-slot="dialog-content" class="modal-content" v-bind="contentAttrs">
        <slot />
        <button
          v-if="props.showCloseButton"
          type="button"
          data-slot="dialog-close"
          class="btn-close"
          data-bs-dismiss="modal"
          aria-label="Close"
        />
      </div>
    </div>
  </DialogPortal>
</template>
