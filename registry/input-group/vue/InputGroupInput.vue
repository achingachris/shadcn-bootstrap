<script setup lang="ts">
import { Input } from "@/components/ui/input";

// v-model for a controlled input, or default-value for an uncontrolled one.
const props = defineProps<{ defaultValue?: string | number }>();
const model = defineModel<string | number>();
</script>

<template>
  <Input v-model="model" :default-value="props.defaultValue" data-slot="input-group-control" />
</template>
