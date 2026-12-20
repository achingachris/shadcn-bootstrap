<script setup lang="ts">
import { ref } from "vue";
import { ArrowUp, FileText, Image as ImageIcon, Paperclip, Wrench, X } from "@lucide/vue";

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";

type FileItem = {
  id: string;
  name: string;
  detail: string;
  state: "done" | "uploading" | "error";
};

const tools = [
  { id: "web", label: "Web search", hint: "Look up public pages" },
  { id: "code", label: "Code interpreter", hint: "Run short scripts" },
  { id: "docs", label: "Workspace docs", hint: "Search indexed briefs" },
];

const prompt = ref("");
const files = ref<FileItem[]>([
  { id: "f1", name: "q3-brief.pdf", detail: "PDF · 1.2 MB", state: "done" },
  { id: "f2", name: "wireframe.png", detail: "Uploading · 48%", state: "uploading" },
]);
const activeTools = ref<string[]>(["docs"]);
const sent = ref<string | null>(null);

function toggleTool(id: string) {
  activeTools.value = activeTools.value.includes(id)
    ? activeTools.value.filter((item) => item !== id)
    : [...activeTools.value, id];
}

function addSample(kind: "pdf" | "image") {
  const next: FileItem =
    kind === "pdf"
      ? { id: `f-${Date.now()}`, name: "notes.pdf", detail: "PDF · 640 KB", state: "done" }
      : { id: `f-${Date.now()}`, name: "capture.png", detail: "PNG · 220 KB", state: "done" };
  files.value = [...files.value, next];
}

function removeFile(id: string) {
  files.value = files.value.filter((item) => item.id !== id);
}

function send() {
  const text = prompt.value.trim();
  if (!text && !files.value.length) return;
  sent.value = [
    text || "(no text)",
    files.value.length ? `${files.value.length} attachment(s)` : null,
    activeTools.value.length ? `tools: ${activeTools.value.join(", ")}` : null,
  ]
    .filter(Boolean)
    .join(" · ");
  prompt.value = "";
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-4">
    <div class="w-100 d-flex flex-column gap-3" style="max-width: 36rem">
      <header>
        <p class="small fg-3 mb-1">Composer</p>
        <h1 class="h4 mb-0" style="letter-spacing: -0.04em">Prompt with attachments and tools</h1>
      </header>

      <form class="border bg-1 p-3 d-flex flex-column gap-3" style="border-radius: var(--radius)" @submit.prevent="send">
        <AttachmentGroup v-if="files.length" aria-label="Attached files" class="gap-2">
          <Attachment v-for="file in files" :key="file.id" :state="file.state" size="sm">
            <AttachmentMedia>
              <FileText :size="16" aria-hidden="true" />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{{ file.name }}</AttachmentTitle>
              <AttachmentDescription>{{ file.detail }}</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction :aria-label="`Remove ${file.name}`" @click="removeFile(file.id)">
                <X :size="14" aria-hidden="true" />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        </AttachmentGroup>

        <label for="ai-05-prompt" class="visually-hidden">Prompt</label>
        <Textarea
          id="ai-05-prompt"
          v-model="prompt"
          :rows="4"
          placeholder="Describe the task. Attach files or enable tools below."
          class="border-0 shadow-none bg-transparent px-0"
        />

        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div class="d-flex flex-wrap gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger :as="Button" type="button" variant="outline" size="sm">
                <Paperclip :size="14" aria-hidden="true" />
                Attach
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Add file</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem @click="addSample('pdf')">
                  <FileText :size="14" aria-hidden="true" />
                  Sample PDF
                </DropdownMenuItem>
                <DropdownMenuItem @click="addSample('image')">
                  <ImageIcon :size="14" aria-hidden="true" />
                  Sample image
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger :as="Button" type="button" variant="outline" size="sm">
                <Wrench :size="14" aria-hidden="true" />
                Tools{{ activeTools.length ? ` (${activeTools.length})` : "" }}
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Enabled tools</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  v-for="tool in tools"
                  :key="tool.id"
                  :model-value="activeTools.includes(tool.id)"
                  @update:model-value="toggleTool(tool.id)"
                >
                  <span class="d-flex flex-column align-items-start">
                    <span>{{ tool.label }}</span>
                    <span class="small fg-3">{{ tool.hint }}</span>
                  </span>
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <Button type="submit" size="sm" :disabled="!prompt.trim() && !files.length">
            <ArrowUp :size="14" aria-hidden="true" />
            Send
          </Button>
        </div>
      </form>

      <p v-if="sent" class="small fg-3 mb-0" role="status">Queued: {{ sent }}</p>
      <p v-else class="small fg-3 mb-0">Tools stay on until you turn them off.</p>
    </div>
  </main>
</template>
