<script setup lang="ts">
const props = withDefaults(defineProps<{ showCloseButton?: boolean }>(), { showCloseButton: false });
</script>

<template>
  <div data-slot="dialog-footer" class="modal-footer">
    <slot />
    <button v-if="props.showCloseButton" type="button" data-slot="dialog-close" class="btn btn-outline-secondary" data-bs-dismiss="modal">
      Close
    </button>
  </div>
</template>
