<script setup lang="ts">
import { computed, ref } from "vue";
import { FileText, Folder, Trash2 } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface Entry {
  id: string;
  name: string;
  kind: "folder" | "file";
  size: string;
  updated: string;
  parent: string;
}

const entries: Entry[] = [
  { id: "f1", name: "Blocks", kind: "folder", size: "—", updated: "Today", parent: "root" },
  { id: "f2", name: "Themes", kind: "folder", size: "—", updated: "Yesterday", parent: "root" },
  { id: "f3", name: "README.md", kind: "file", size: "12 KB", updated: "Today", parent: "root" },
  { id: "f4", name: "AGENTS.md", kind: "file", size: "48 KB", updated: "Today", parent: "root" },
  { id: "f5", name: "productivity-01", kind: "folder", size: "—", updated: "Today", parent: "f1" },
  { id: "f6", name: "productivity-01.json", kind: "file", size: "1 KB", updated: "Today", parent: "f1" },
  { id: "f7", name: "page.tsx", kind: "file", size: "6 KB", updated: "Today", parent: "f5" },
  { id: "f8", name: "themes.mjs", kind: "file", size: "22 KB", updated: "Mon", parent: "f2" },
];

const labels: Record<string, string> = {
  root: "Workspace",
  f1: "Blocks",
  f2: "Themes",
  f5: "productivity-01",
};

const folderId = ref("root");
const selected = ref<string[]>([]);

const visible = computed(() => entries.filter((entry) => entry.parent === folderId.value));

const crumbs = computed(() => {
  const path = ["root"];
  if (folderId.value === "f5") path.push("f1", "f5");
  else if (folderId.value !== "root") path.push(folderId.value);
  return path;
});

const allSelected = computed(
  () => visible.value.length > 0 && visible.value.every((entry) => selected.value.includes(entry.id)),
);

function openFolder(id: string) {
  folderId.value = id;
  selected.value = [];
}

function toggle(id: string, checked: boolean | undefined) {
  selected.value = checked ? [...selected.value, id] : selected.value.filter((item) => item !== id);
}

function toggleAll(checked: boolean | undefined) {
  selected.value = checked ? visible.value.map((entry) => entry.id) : [];
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 72rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Storage</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Files</h1>
      </div>
      <div class="d-flex align-items-center gap-2">
        <Badge variant="outline">{{ selected.length }} selected</Badge>
        <Button type="button" size="sm" variant="outline" :disabled="selected.length === 0">
          <Trash2 :size="14" aria-hidden="true" />
          Delete
        </Button>
      </div>
    </header>

    <Breadcrumb>
      <BreadcrumbList>
        <template v-for="(crumb, index) in crumbs" :key="crumb">
          <BreadcrumbItem>
            <BreadcrumbLink v-if="index < crumbs.length - 1" href="#" @click.prevent="openFolder(crumb)">
              {{ labels[crumb] }}
            </BreadcrumbLink>
            <BreadcrumbPage v-else>{{ labels[crumb] }}</BreadcrumbPage>
          </BreadcrumbItem>
          <BreadcrumbSeparator v-if="index < crumbs.length - 1" />
        </template>
      </BreadcrumbList>
    </Breadcrumb>

    <div class="border overflow-x-auto" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead style="width: 2.5rem">
              <Checkbox
                :model-value="allSelected"
                :indeterminate="selected.length > 0 && !allSelected"
                aria-label="Select all in folder"
                @update:model-value="toggleAll"
              />
            </TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Size</TableHead>
            <TableHead>Updated</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-if="visible.length === 0">
            <TableCell :colspan="4" class="fg-3 small text-center py-5">This folder is empty.</TableCell>
          </TableRow>
          <template v-else>
            <TableRow v-for="entry in visible" :key="entry.id">
              <TableCell>
                <Checkbox
                  :model-value="selected.includes(entry.id)"
                  :aria-label="`Select ${entry.name}`"
                  @update:model-value="(checked) => toggle(entry.id, checked)"
                />
              </TableCell>
              <TableCell>
                <button
                  v-if="entry.kind === 'folder'"
                  type="button"
                  class="border-0 bg-transparent p-0 d-inline-flex align-items-center gap-2 small fw-medium"
                  style="cursor: pointer"
                  @click="openFolder(entry.id)"
                >
                  <Folder :size="14" aria-hidden="true" />
                  {{ entry.name }}
                </button>
                <span v-else class="d-inline-flex align-items-center gap-2 small">
                  <FileText :size="14" aria-hidden="true" />
                  {{ entry.name }}
                </span>
              </TableCell>
              <TableCell class="fg-3 small">{{ entry.size }}</TableCell>
              <TableCell class="fg-3 small">{{ entry.updated }}</TableCell>
            </TableRow>
          </template>
        </TableBody>
      </Table>
    </div>
  </main>
</template>
