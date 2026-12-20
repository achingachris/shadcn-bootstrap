<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import { Copy, Download } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CODE = `<section class="hero">
  <h1>Northwind</h1>
  <p>Ship reviews without a seat.</p>
  <a class="btn btn-solid theme-primary" href="/start">Start free</a>
</section>`;

const copied = ref(false);
let copyTimer: number | null = null;

onBeforeUnmount(() => {
  if (copyTimer != null) window.clearTimeout(copyTimer);
});

async function copy() {
  try {
    await navigator.clipboard.writeText(CODE);
    copied.value = true;
    if (copyTimer != null) window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => (copied.value = false), 1500);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 52rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
      <div>
        <p class="small fg-3 mb-1">Artifact</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.04em">Landing hero snippet</h1>
      </div>
      <div class="d-flex align-items-center gap-2">
        <Badge variant="outline">HTML</Badge>
        <Button type="button" size="sm" variant="outline">
          <Download :size="14" aria-hidden="true" />
          Export
        </Button>
      </div>
    </header>

    <Tabs default-value="preview" class="d-flex flex-column gap-3">
      <TabsList aria-label="Artifact views">
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>

      <TabsContent value="preview">
        <div
          class="border p-7 d-flex flex-column align-items-start gap-3"
          style="
            border-radius: var(--radius);
            background: linear-gradient(160deg, color-mix(in oklch, var(--primary) 12%, var(--background)), var(--background));
            min-height: 18rem;
          "
        >
          <p class="small text-uppercase fg-3 mb-0" style="letter-spacing: 0.08em">Northwind</p>
          <h2 class="h1 mb-0" style="letter-spacing: -0.05em; max-width: 12ch">Ship reviews without a seat.</h2>
          <p class="fg-3 mb-0" style="max-width: 32ch">
            Preview of the generated hero. Styles use theme tokens so light and dark both hold.
          </p>
          <Button type="button">Start free</Button>
        </div>
      </TabsContent>

      <TabsContent value="code">
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>hero.html</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton :value="CODE" aria-label="Copy code" @click="copy">
                <Copy :size="14" aria-hidden="true" />
              </CodeBlockCopyButton>
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent :code="CODE" line-numbers />
        </CodeBlock>
        <p v-if="copied" class="small fg-3 mt-2 mb-0" role="status">Copied to clipboard.</p>
      </TabsContent>
    </Tabs>
  </main>
</template>
