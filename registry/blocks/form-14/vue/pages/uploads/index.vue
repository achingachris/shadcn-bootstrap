<script setup lang="ts">
import { ref, watchEffect } from "vue";
import { FileIcon, Upload, X } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

type UploadItem = {
  id: string;
  name: string;
  size: string;
  progress: number;
};

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const items = ref<UploadItem[]>([]);
const active = ref(false);
const inputRef = ref<HTMLInputElement>();

// While a file is pending, step every pending file's progress; runs again on each change.
watchEffect((onCleanup) => {
  const pending = items.value.filter((item) => item.progress < 100);
  if (!pending.length) return;
  const timer = window.setInterval(() => {
    items.value = items.value.map((item) =>
      item.progress >= 100 ? item : { ...item, progress: Math.min(100, item.progress + 12) },
    );
  }, 280);
  onCleanup(() => window.clearInterval(timer));
});

function addFiles(files: FileList | null | undefined) {
  if (!files?.length) return;
  const next = Array.from(files).map((file, index) => ({
    id: `${file.name}-${Date.now()}-${index}`,
    name: file.name,
    size: formatSize(file.size),
    progress: 8,
  }));
  items.value = [...next, ...items.value];
}

function onDrop(event: DragEvent) {
  active.value = false;
  addFiles(event.dataTransfer?.files);
}

function onChange(event: Event) {
  const input = event.target as HTMLInputElement;
  addFiles(input.files);
  input.value = "";
}

function remove(id: string) {
  items.value = items.value.filter((f) => f.id !== id);
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Upload files</h1>
      <p class="fg-3 mb-0">Drop files here or browse. Progress fills per file.</p>
    </header>

    <div
      :class="[$style.dropzone, { [$style.dropzoneActive]: active }]"
      @dragenter.prevent="active = true"
      @dragover.prevent
      @dragleave="active = false"
      @drop.prevent="onDrop"
    >
      <Upload :size="20" class="mb-3" aria-hidden="true" />
      <p class="mb-2 fw-medium">Drop files to upload</p>
      <p class="small fg-3 mb-3">PNG, JPG, PDF up to 10 MB</p>
      <Button type="button" variant="outline" @click="inputRef?.click()">Browse files</Button>
      <input ref="inputRef" type="file" class="d-none" multiple @change="onChange">
    </div>

    <ul v-if="items.length > 0" class="list-unstyled mb-0 d-flex flex-column gap-3">
      <li v-for="item in items" :key="item.id" class="border p-3" style="border-radius: var(--radius)">
        <div class="d-flex align-items-start gap-3 mb-2">
          <FileIcon :size="16" class="mt-1 fg-3" aria-hidden="true" />
          <div class="flex-grow-1">
            <p class="mb-0 fw-medium text-truncate">{{ item.name }}</p>
            <p class="small fg-3 mb-0">
              {{ item.size }} · {{ item.progress >= 100 ? "Complete" : `${item.progress}%` }}
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            :aria-label="`Remove ${item.name}`"
            @click="remove(item.id)"
          >
            <X :size="14" aria-hidden="true" />
          </Button>
        </div>
        <Progress :value="item.progress" :aria-label="`${item.name} upload progress`" />
      </li>
    </ul>
  </main>
</template>

<style module>
@layer custom {
  .dropzone {
    border: 1px dashed var(--border);
    border-radius: var(--radius);
    padding: 2.5rem 1.5rem;
    text-align: center;
    transition: border-color 150ms ease, background-color 150ms ease;
  }

  .dropzoneActive {
    border-color: var(--foreground);
    background: var(--bg-1);
  }

  @media (prefers-reduced-motion: reduce) {
    .dropzone {
      transition: none;
    }
  }
}
</style>
