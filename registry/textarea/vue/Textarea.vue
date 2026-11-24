<script setup lang="ts">
const model = defineModel<string>();
</script>

<template>
  <textarea v-model="model" data-slot="textarea" class="form-control" />
</template>
