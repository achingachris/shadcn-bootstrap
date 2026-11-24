<script setup lang="ts">
import { computed } from "vue";
import CodeBlockLine from "./CodeBlockLine.vue";

// Pass the text as `code` (split into lines when line-numbers is set), or CodeBlockLine children.
const props = withDefaults(defineProps<{ code?: string; wrap?: boolean; lineNumbers?: boolean; startLine?: number }>(), {
  wrap: false,
  lineNumbers: false,
  startLine: 1,
});

const lines = computed(() => (props.code === undefined ? [] : props.code.replace(/\n$/, "").split("\n")));
const style = computed(() => {
  if (!props.lineNumbers) return undefined;
  // Widen the gutter past 3 digits (the CSS default) so numbers like 1006 fit.
  const digits = String(props.startLine - 1 + lines.value.length).length;
  return { counterReset: `line ${props.startLine - 1}`, ...(digits > 3 && { "--code-block-gutter": `${digits}ch` }) };
});
</script>

<template>
  <pre
    data-slot="code-block-content"
    :data-wrap="props.wrap || undefined"
    :data-numbered="props.lineNumbers || undefined"
    dir="ltr"
    tabindex="0"
    :style="style"
    :class="['code-block-content', { 'code-block-numbered': props.lineNumbers, 'code-block-wrap': props.wrap }]"
  ><code data-slot="code-block-code" class="code-block-code"><template v-if="props.code !== undefined && props.lineNumbers"><CodeBlockLine v-for="(line, index) in lines" :key="index">{{ line }}</CodeBlockLine></template><template v-else-if="props.code !== undefined">{{ props.code }}</template><slot v-else /></code></pre>
</template>
