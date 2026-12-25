<script setup lang="ts">
import { inject } from "vue";
import { sheetKey } from "./utils";

const sheet = inject(sheetKey, null);
</script>

<template>
  <h2 :id="sheet ? `${sheet.id.value}-title` : undefined" data-slot="sheet-title" class="offcanvas-title"><slot /></h2>
</template>
