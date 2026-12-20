<script setup lang="ts">
import { ref } from "vue";
import { FileText, Image as ImageIcon, X } from "@lucide/vue";

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";

type SupportFile = { id: string; title: string; meta: string; icon: "file" | "image" };

const seedFiles: SupportFile[] = [
  { id: "f1", title: "error-trace.txt", meta: "18 KB", icon: "file" },
  { id: "f2", title: "checkout.png", meta: "240 KB", icon: "image" },
];

const files = ref<SupportFile[]>(seedFiles);
const sent = ref(false);
const category = ref("billing");
const severity = ref("medium");

function removeFile(id: string) {
  files.value = files.value.filter((item) => item.id !== id);
}

function addFile() {
  files.value = [
    ...files.value,
    { id: `f-${Date.now()}`, title: "console-log.txt", meta: "6 KB", icon: "file" },
  ];
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 40rem">
    <header class="mb-5 border-bottom pb-4">
      <p class="fg-3 small mb-1">Support</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Contact support</h1>
      <p class="fg-3 mb-0">Pick a category and severity, then attach anything that helps diagnose it.</p>
    </header>

    <div v-if="sent" class="border rounded-4 p-4">
      <h2 class="h4 mb-2">Ticket created</h2>
      <p class="fg-3 mb-3">We filed this as SUP-1842. Expect a reply within one business day.</p>
      <Button type="button" variant="outline" @click="sent = false">Open another ticket</Button>
    </div>
    <form v-else class="d-flex flex-column gap-4" @submit.prevent="sent = true">
      <FieldGroup>
        <Field>
          <FieldLabel for="sup-subject">Subject</FieldLabel>
          <Input id="sup-subject" required default-value="Checkout fails on Safari" />
        </Field>
        <Field>
          <FieldLabel for="sup-category">Category</FieldLabel>
          <NativeSelect id="sup-category" v-model="category">
            <NativeSelectOption value="account">Account access</NativeSelectOption>
            <NativeSelectOption value="billing">Billing</NativeSelectOption>
            <NativeSelectOption value="bug">Product bug</NativeSelectOption>
            <NativeSelectOption value="other">Something else</NativeSelectOption>
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel for="sup-severity">Severity</FieldLabel>
          <NativeSelect id="sup-severity" v-model="severity">
            <NativeSelectOption value="low">Low · inconvenience</NativeSelectOption>
            <NativeSelectOption value="medium">Medium · workflow blocked</NativeSelectOption>
            <NativeSelectOption value="high">High · production outage</NativeSelectOption>
          </NativeSelect>
          <FieldDescription>High severity pages on-call during business hours.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel for="sup-details">Details</FieldLabel>
          <Textarea
            id="sup-details"
            :rows="5"
            required
            default-value="Safari 19 on macOS. The pay button stays disabled after entering a card."
          />
        </Field>
      </FieldGroup>

      <div>
        <p id="sup-files-label" class="fw-medium mb-2">Attachments</p>
        <AttachmentGroup aria-labelledby="sup-files-label" class="mb-3">
          <Attachment v-for="file in files" :key="file.id">
            <AttachmentMedia>
              <ImageIcon v-if="file.icon === 'image'" :size="16" aria-hidden="true" />
              <FileText v-else :size="16" aria-hidden="true" />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{{ file.title }}</AttachmentTitle>
              <AttachmentDescription>{{ file.meta }}</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction :aria-label="`Remove ${file.title}`" @click="removeFile(file.id)">
                <X :size="14" aria-hidden="true" />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        </AttachmentGroup>
        <AttachmentTrigger @click="addFile">Add another file</AttachmentTrigger>
      </div>

      <Button type="submit" class="align-self-start">Submit ticket</Button>
    </form>
  </main>
</template>
