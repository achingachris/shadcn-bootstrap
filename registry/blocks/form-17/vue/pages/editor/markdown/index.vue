<script setup lang="ts">
import { computed, ref } from "vue";

import { Col, Row } from "@/components/ui/grid";
import { Textarea } from "@/components/ui/textarea";

type Part = { text: string; bold: boolean };
type Block =
  | { key: string; kind: "ul"; items: string[] }
  | { key: string; kind: "h2"; text: string }
  | { key: string; kind: "h3"; text: string }
  | { key: string; kind: "spacer" }
  | { key: string; kind: "p"; parts: Part[] };

// A small Markdown subset: # and ## headings, - lists, **bold** and blank lines.
function renderMarkdown(source: string) {
  const lines = source.split("\n");
  const blocks: Block[] = [];
  let list: string[] = [];

  const flushList = () => {
    if (!list.length) return;
    blocks.push({ key: `ul-${blocks.length}`, kind: "ul", items: list });
    list = [];
  };

  lines.forEach((line, index) => {
    if (line.startsWith("- ")) {
      list.push(line.slice(2));
      return;
    }
    flushList();
    if (line.startsWith("# ")) {
      blocks.push({ key: String(index), kind: "h2", text: line.slice(2) });
      return;
    }
    if (line.startsWith("## ")) {
      blocks.push({ key: String(index), kind: "h3", text: line.slice(3) });
      return;
    }
    if (!line.trim()) {
      blocks.push({ key: String(index), kind: "spacer" });
      return;
    }
    const parts = line
      .split(/(\*\*[^*]+\*\*)/g)
      .map((part) =>
        part.startsWith("**") && part.endsWith("**") ? { text: part.slice(2, -2), bold: true } : { text: part, bold: false },
      );
    blocks.push({ key: String(index), kind: "p", parts });
  });
  flushList();
  return blocks;
}

const starter = `# Release notes

Ship **form blocks** with labels, not placeholders alone.

## Included

- Password strength
- Faceted filters
- Date range presets
`;

const source = ref(starter);
const preview = computed(() => renderMarkdown(source.value));
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style="max-width: 56rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Markdown</h1>
      <p class="fg-3 mb-0">Write on the left. Preview updates on the right.</p>
    </header>

    <Row :gutter="4">
      <Col :span="12" :md="6">
        <label for="md-source" class="form-label">Source</label>
        <Textarea id="md-source" v-model="source" :rows="16" class="font-monospace" />
      </Col>
      <Col :span="12" :md="6">
        <p class="form-label mb-2">Preview</p>
        <div class="border p-3" style="border-radius: var(--radius); min-height: 20rem">
          <template v-for="block in preview" :key="block.key">
            <ul v-if="block.kind === 'ul'" class="mb-3">
              <li v-for="(item, index) in block.items" :key="index">{{ item }}</li>
            </ul>
            <h2 v-else-if="block.kind === 'h2'" class="h4 mb-2">{{ block.text }}</h2>
            <h3 v-else-if="block.kind === 'h3'" class="h5 mb-2">{{ block.text }}</h3>
            <div v-else-if="block.kind === 'spacer'" class="mb-2" />
            <p v-else class="mb-2"><template v-for="(part, index) in block.parts" :key="index"><strong v-if="part.bold">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></p>
          </template>
        </div>
      </Col>
    </Row>
  </main>
</template>
