<script setup lang="ts">
import { ref } from "vue";
import { FileText, Folder } from "@lucide/vue";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

const files = [
  { name: "Q1 forecast.xlsx", kind: "file" as const, meta: "128 KB · Today" },
  { name: "Brand assets", kind: "folder" as const, meta: "12 items · Mon" },
  { name: "Launch checklist.md", kind: "file" as const, meta: "8 KB · Sun" },
];

const lastAction = ref("Right-click a row to open actions.");
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 40rem">
      <p class="fg-3 small mb-2">Files · Shared</p>
      <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Workspace drive</h1>
      <p class="fg-3 small mb-5">{{ lastAction }}</p>

      <ul class="list-unstyled border-top mb-0">
        <li v-for="file in files" :key="file.name">
          <ContextMenu>
            <ContextMenuTrigger class="d-flex align-items-center gap-3 border-bottom py-3 px-2" style="cursor: context-menu">
              <Folder v-if="file.kind === 'folder'" :size="18" aria-hidden="true" />
              <FileText v-else :size="18" aria-hidden="true" />
              <div class="flex-grow-1 min-w-0">
                <p class="mb-0 text-truncate fw-medium">{{ file.name }}</p>
                <p class="fg-3 small mb-0">{{ file.meta }}</p>
              </div>
            </ContextMenuTrigger>
            <ContextMenuContent style="width: 12rem">
              <ContextMenuItem @click="lastAction = `Opened ${file.name}`">Open<ContextMenuShortcut>↵</ContextMenuShortcut></ContextMenuItem>
              <ContextMenuItem @click="lastAction = `Renamed ${file.name}`">Rename</ContextMenuItem>
              <ContextMenuSub>
                <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
                <ContextMenuSubContent>
                  <ContextMenuItem @click="lastAction = `Moved ${file.name} to Archive`">Archive</ContextMenuItem>
                  <ContextMenuItem @click="lastAction = `Moved ${file.name} to Shared`">Shared</ContextMenuItem>
                </ContextMenuSubContent>
              </ContextMenuSub>
              <ContextMenuSeparator />
              <ContextMenuItem variant="destructive" @click="lastAction = `Deleted ${file.name}`">Delete</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </li>
      </ul>
    </div>
  </main>
</template>
