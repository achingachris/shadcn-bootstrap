<script setup lang="ts">
import { ref } from "vue";
import { Paperclip, Send, Smile, X } from "@lucide/vue";

import {
  Attachment,
  AttachmentContent,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

const emoji = ["👍", "🎉", "👀", "✅", "🙌"];

const text = ref("");
const files = ref([{ id: "a1", name: "brief.pdf", size: "240 KB" }]);
const showEmoji = ref(false);

function onSubmit() {
  text.value = "";
  files.value = [];
}

function removeFile(id: string) {
  files.value = files.value.filter((x) => x.id !== id);
}

function attachFile() {
  files.value = [...files.value, { id: `a${files.value.length + 1}`, name: "screenshot.png", size: "1.1 MB" }];
}

function insertEmoji(e: string) {
  text.value += e;
  showEmoji.value = false;
}

// Enter sends, Shift+Enter (or any other modifier) adds a new line. Not while an IME is composing.
function onKeydown(e: KeyboardEvent) {
  if (e.key !== "Enter" || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.isComposing || e.keyCode === 229) return;
  e.preventDefault();
  if (!e.repeat) (e.currentTarget as HTMLTextAreaElement).form?.requestSubmit();
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 36rem">
    <header class="mb-4">
      <p class="fg-3 small mb-1">Composer</p>
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Chat input</h1>
    </header>

    <form class="border p-3 d-flex flex-column gap-3" style="border-radius: var(--radius)" @submit.prevent="onSubmit">
      <AttachmentGroup v-if="files.length > 0" aria-label="Attachments" class="d-flex gap-2 flex-wrap">
        <Attachment
          v-for="f in files"
          :key="f.id"
          size="sm"
          class="border px-2 py-1 d-flex align-items-center gap-2"
          style="border-radius: var(--radius)"
        >
          <AttachmentMedia>
            <Paperclip :size="14" aria-hidden="true" />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle class="small mb-0">{{ f.name }}</AttachmentTitle>
            <span class="fg-3" style="font-size: 0.7rem">{{ f.size }}</span>
          </AttachmentContent>
          <Button type="button" size="icon-sm" variant="ghost" :aria-label="`Remove ${f.name}`" @click="removeFile(f.id)">
            <X :size="14" />
          </Button>
        </Attachment>
      </AttachmentGroup>

      <Field>
        <FieldLabel for="chat-message">Message</FieldLabel>
        <Textarea
          id="chat-message"
          v-model="text"
          :rows="3"
          placeholder="Write a reply. Shift+Enter for a new line."
          @keydown="onKeydown"
        />
      </Field>

      <div v-if="showEmoji" class="d-flex gap-2" role="listbox" aria-label="Emoji">
        <Button v-for="e in emoji" :key="e" type="button" variant="outline" size="sm" @click="insertEmoji(e)">
          <span aria-hidden="true">{{ e }}</span>
          <span class="visually-hidden">Insert {{ e }}</span>
        </Button>
      </div>

      <div class="d-flex align-items-center justify-content-between gap-2">
        <ButtonGroup>
          <Button type="button" variant="outline" size="sm" aria-label="Attach file" @click="attachFile">
            <Paperclip :size="14" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label="Insert emoji"
            :aria-pressed="showEmoji ? 'true' : 'false'"
            @click="showEmoji = !showEmoji"
          >
            <Smile :size="14" aria-hidden="true" />
          </Button>
        </ButtonGroup>
        <Button type="submit" :disabled="!text.trim() && files.length === 0">
          <Send :size="14" aria-hidden="true" />
          Send
        </Button>
      </div>
    </form>
  </main>
</template>
