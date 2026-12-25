<script setup lang="ts">
import { Bold, Italic, List, ListOrdered, Underline } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

function run(command: string, value?: string) {
  document.execCommand(command, false, value);
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style="max-width: 40rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Rich text</h1>
      <p class="fg-3 mb-0">Toolbar applies formatting to the selection.</p>
    </header>

    <div class="border" style="border-radius: var(--radius)">
      <div class="d-flex flex-wrap align-items-center gap-1 p-2 border-bottom" role="toolbar" aria-label="Formatting">
        <Button type="button" size="sm" variant="ghost" aria-label="Bold" @click="run('bold')">
          <Bold :size="14" aria-hidden="true" />
        </Button>
        <Button type="button" size="sm" variant="ghost" aria-label="Italic" @click="run('italic')">
          <Italic :size="14" aria-hidden="true" />
        </Button>
        <Button type="button" size="sm" variant="ghost" aria-label="Underline" @click="run('underline')">
          <Underline :size="14" aria-hidden="true" />
        </Button>
        <Separator orientation="vertical" class="mx-1 align-self-stretch" />
        <Button type="button" size="sm" variant="ghost" aria-label="Bullet list" @click="run('insertUnorderedList')">
          <List :size="14" aria-hidden="true" />
        </Button>
        <Button type="button" size="sm" variant="ghost" aria-label="Numbered list" @click="run('insertOrderedList')">
          <ListOrdered :size="14" aria-hidden="true" />
        </Button>
      </div>
      <!-- Static content: Vue renders it once and leaves the editable DOM to the browser. -->
      <div
        :class="$style.editor"
        contenteditable="true"
        role="textbox"
        aria-multiline="true"
        aria-label="Post body"
        data-placeholder="Write your post"
      >
        <p>Ship the form blocks with clear labels and short helper text.</p>
      </div>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .editor {
    min-height: 12rem;
    padding: 1rem 1.25rem;
    outline: none;
  }

  .editor:focus-visible {
    box-shadow: inset 0 0 0 2px var(--ring);
  }
}
</style>
