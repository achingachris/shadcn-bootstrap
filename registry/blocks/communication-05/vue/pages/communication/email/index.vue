<script setup lang="ts">
import { ref } from "vue";
import { Paperclip, Reply } from "@lucide/vue";

import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

const thread = [
  {
    id: "1",
    from: "Mei Lin",
    initials: "ML",
    time: "Mon 09:12",
    body: "Sharing the Q3 pricing copy for sign-off. Annual discount line is updated and the footnote is gone.",
  },
  {
    id: "2",
    from: "You",
    initials: "YA",
    time: "Mon 10:04",
    body: "Looks good. Can we keep the EU tax note as a tooltip instead of body copy?",
  },
  {
    id: "3",
    from: "Mei Lin",
    initials: "ML",
    time: "Mon 10:22",
    body: "Done. Attached the revised PDF and the source doc.",
  },
];

const reply = ref("");
const sent = ref(false);

function onSubmit() {
  if (!reply.value.trim()) return;
  sent.value = true;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 44rem">
    <header class="d-flex flex-wrap align-items-start justify-content-between gap-3">
      <div>
        <div class="d-flex align-items-center gap-2 mb-2">
          <Badge variant="outline">Review</Badge>
          <span class="fg-3 small">3 messages</span>
        </div>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Sign-off on Q3 pricing copy</h1>
      </div>
      <Button type="button" variant="outline" size="sm">
        <Reply :size="14" aria-hidden="true" />
        Reply all
      </Button>
    </header>

    <div class="d-flex flex-column gap-4">
      <article v-for="(m, i) in thread" :key="m.id">
        <Separator v-if="i > 0" class="mb-4" />
        <div class="d-flex gap-3">
          <Avatar>
            <AvatarFallback>{{ m.initials }}</AvatarFallback>
          </Avatar>
          <div class="min-w-0 flex-grow-1">
            <div class="d-flex flex-wrap justify-content-between gap-2 mb-2">
              <p class="mb-0 fw-medium">{{ m.from }}</p>
              <p class="mb-0 fg-3 small">{{ m.time }}</p>
            </div>
            <p class="mb-0" style="line-height: 1.6">{{ m.body }}</p>
          </div>
        </div>
      </article>
    </div>

    <AttachmentGroup aria-label="Attachments" class="d-flex flex-column gap-2">
      <Attachment class="border p-3 d-flex align-items-center gap-3" style="border-radius: var(--radius)">
        <AttachmentMedia>
          <Paperclip :size="16" aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle class="mb-0">Q3-pricing-final.pdf</AttachmentTitle>
          <AttachmentDescription class="fg-3 small mb-0">318 KB</AttachmentDescription>
        </AttachmentContent>
        <Button type="button" size="sm" variant="outline">Download</Button>
      </Attachment>
      <Attachment class="border p-3 d-flex align-items-center gap-3" style="border-radius: var(--radius)">
        <AttachmentMedia>
          <Paperclip :size="16" aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle class="mb-0">pricing-copy.docx</AttachmentTitle>
          <AttachmentDescription class="fg-3 small mb-0">86 KB</AttachmentDescription>
        </AttachmentContent>
        <Button type="button" size="sm" variant="outline">Download</Button>
      </Attachment>
    </AttachmentGroup>

    <section class="border-top pt-4" aria-label="Quick reply">
      <p v-if="sent" class="mb-0 fw-medium">Reply sent.</p>
      <form v-else class="d-flex flex-column gap-3" @submit.prevent="onSubmit">
        <label for="quick-reply" class="fw-medium small">Quick reply</label>
        <Textarea id="quick-reply" v-model="reply" :rows="3" placeholder="Thanks, approved." />
        <div class="d-flex gap-2">
          <Button type="submit" :disabled="!reply.trim()">Send reply</Button>
          <Button type="button" variant="outline" @click="reply = ''">Clear</Button>
        </div>
      </form>
    </section>
  </main>
</template>
