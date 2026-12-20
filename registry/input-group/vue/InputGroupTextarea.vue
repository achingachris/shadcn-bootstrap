<script setup lang="ts">
import { Textarea } from "@/components/ui/textarea";

// v-model for a controlled textarea, or default-value for an uncontrolled one.
const props = defineProps<{ defaultValue?: string }>();
const model = defineModel<string>();
</script>

<template>
  <Textarea v-model="model" :default-value="props.defaultValue" data-slot="input-group-control" />
</template>
