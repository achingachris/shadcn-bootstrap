<script setup lang="ts">
import { ref } from "vue";
import { Bold, Italic, Link2, List, Paperclip, Underline } from "@lucide/vue";

import {
  Attachment,
  AttachmentContent,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Chip, ChipRemove } from "@/components/ui/chip";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const to = ref(["mei@acme.com", "samir@acme.com"]);
const ccOpen = ref(false);
const subject = ref("Friday note draft #19");
const body = ref("Three shipped items ready to edit before 16:00.\n\n");
const draftSaved = ref(false);
const recipient = ref("");

function removeRecipient(addr: string) {
  to.value = to.value.filter((x) => x !== addr);
}

// Enter adds the typed address as a chip and clears the field.
function onRecipientKeydown(e: KeyboardEvent) {
  if (e.key !== "Enter") return;
  e.preventDefault();
  const value = recipient.value.trim();
  if (!value) return;
  to.value = [...to.value, value];
  recipient.value = "";
}

function onSubmit() {
  draftSaved.value = false;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 44rem">
    <header class="mb-4 d-flex align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Compose</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">New email</h1>
      </div>
      <span v-if="draftSaved" class="fg-3 small">Draft saved</span>
    </header>

    <form
      class="border p-4 d-flex flex-column gap-4"
      style="border-radius: var(--radius)"
      @submit.prevent="onSubmit"
    >
      <FieldGroup>
        <Field>
          <div class="d-flex align-items-center justify-content-between gap-2 mb-2">
            <FieldLabel for="email-to" class="mb-0">To</FieldLabel>
            <Button type="button" variant="ghost" size="sm" @click="ccOpen = !ccOpen">
              {{ ccOpen ? "Hide Cc" : "Cc" }}
            </Button>
          </div>
          <div class="d-flex flex-wrap gap-2 align-items-center border px-2 py-2" style="border-radius: var(--radius)">
            <Chip v-for="addr in to" :key="addr">
              {{ addr }}
              <ChipRemove :aria-label="`Remove ${addr}`" @click="removeRecipient(addr)" />
            </Chip>
            <Input
              id="email-to"
              v-model="recipient"
              class="border-0 shadow-none flex-grow-1"
              style="min-width: 10rem"
              placeholder="Add recipient"
              aria-label="Add recipient"
              @keydown="onRecipientKeydown"
            />
          </div>
        </Field>
        <Field v-if="ccOpen">
          <FieldLabel for="email-cc">Cc</FieldLabel>
          <Input id="email-cc" placeholder="optional@" autocomplete="off" />
        </Field>
        <Field>
          <FieldLabel for="email-subject">Subject</FieldLabel>
          <Input id="email-subject" v-model="subject" />
        </Field>
        <Field>
          <FieldLabel for="email-body">Message</FieldLabel>
          <ButtonGroup class="mb-2">
            <Button type="button" size="icon-sm" variant="outline" aria-label="Bold"><Bold :size="14" /></Button>
            <Button type="button" size="icon-sm" variant="outline" aria-label="Italic"><Italic :size="14" /></Button>
            <Button type="button" size="icon-sm" variant="outline" aria-label="Underline"><Underline :size="14" /></Button>
            <Button type="button" size="icon-sm" variant="outline" aria-label="List"><List :size="14" /></Button>
            <Button type="button" size="icon-sm" variant="outline" aria-label="Insert link"><Link2 :size="14" /></Button>
          </ButtonGroup>
          <Textarea id="email-body" v-model="body" :rows="8" />
        </Field>
      </FieldGroup>

      <AttachmentGroup aria-label="Attachments" class="d-flex flex-wrap gap-2">
        <Attachment size="sm" class="border px-2 py-1 d-flex align-items-center gap-2" style="border-radius: var(--radius)">
          <AttachmentMedia><Paperclip :size="14" aria-hidden="true" /></AttachmentMedia>
          <AttachmentContent><AttachmentTitle class="small mb-0">friday-note.md</AttachmentTitle></AttachmentContent>
        </Attachment>
        <Button type="button" variant="outline" size="sm">
          <Paperclip :size="14" aria-hidden="true" />
          Attach
        </Button>
      </AttachmentGroup>

      <div class="d-flex flex-wrap gap-2">
        <Button type="submit">Send</Button>
        <Button type="button" variant="outline" @click="draftSaved = true">Save draft</Button>
        <Button type="button" variant="ghost">Discard</Button>
      </div>
    </form>
  </main>
</template>
