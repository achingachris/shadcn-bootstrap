<script setup lang="ts">
import { computed, ref } from "vue";

import { Button } from "@/components/ui/button";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block";

const files = {
  "theme.css": [
    ":root {",
    "  --primary: light-dark(#18181b, #fafafa);",
    "  --radius: 0.5rem;",
    "}",
  ],
  "layout.tsx": [
    "import 'bootstrap/dist/css/bootstrap.min.css';",
    "import 'shadcn-bootstrap/dist/css/shadcn-bootstrap.css';",
    "",
    "export default function RootLayout({ children }) {",
    "  return <html lang=\"en\"><body>{children}</body></html>;",
    "}",
  ],
};

const names = Object.keys(files) as (keyof typeof files)[];

const file = ref<keyof typeof files>("layout.tsx");
const lines = computed(() => files[file.value]);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 56rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
      <div>
        <p class="fg-3 small mb-1">Snippet</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Code block with copy</h1>
      </div>
      <div class="d-inline-flex border p-1 gap-1" style="border-radius: var(--radius)">
        <Button
          v-for="name in names"
          :key="name"
          type="button"
          size="sm"
          :variant="file === name ? 'default' : 'ghost'"
          @click="file = name"
        >
          {{ name }}
        </Button>
      </div>
    </header>

    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>{{ file }}</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton :value="lines.join('\n')" />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent line-numbers>
        <CodeBlockLine v-for="(line, i) in lines" :key="i" :variant="i === 1 ? 'highlighted' : undefined">{{ line || " " }}</CodeBlockLine>
      </CodeBlockContent>
    </CodeBlock>
  </main>
</template>
