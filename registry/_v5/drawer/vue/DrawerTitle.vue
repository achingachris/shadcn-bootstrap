<script setup lang="ts">
import { inject } from "vue";
import { drawerKey } from "./utils";

const drawer = inject(drawerKey, null);
</script>

<template>
  <h2 :id="drawer ? `${drawer.id.value}-title` : undefined" data-slot="drawer-title" class="offcanvas-title"><slot /></h2>
</template>
