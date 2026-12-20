<script setup lang="ts">
import { provide, useId } from "vue";
import { selectGroupKey } from "./utils";

const id = useId();
provide(selectGroupKey, id);
</script>

<template>
  <div data-slot="select-group" role="group" :aria-labelledby="id" class="select-group">
    <slot />
  </div>
</template>
