<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const roles = ["Admin", "Editor", "Viewer"] as const;
const capabilities = [
  { id: "billing", label: "Manage billing" },
  { id: "members", label: "Invite and remove members" },
  { id: "publish", label: "Publish content" },
  { id: "edit", label: "Edit drafts" },
  { id: "comment", label: "Comment" },
  { id: "export", label: "Export data" },
  { id: "api", label: "Manage API keys" },
] as const;

type Role = (typeof roles)[number];

const initial: Record<string, Record<Role, boolean>> = {
  billing: { Admin: true, Editor: false, Viewer: false },
  members: { Admin: true, Editor: false, Viewer: false },
  publish: { Admin: true, Editor: true, Viewer: false },
  edit: { Admin: true, Editor: true, Viewer: false },
  comment: { Admin: true, Editor: true, Viewer: true },
  export: { Admin: true, Editor: true, Viewer: false },
  api: { Admin: true, Editor: false, Viewer: false },
};

const matrix = ref(initial);
const saved = ref(false);

function toggle(capId: string, role: Role, next: boolean) {
  matrix.value = {
    ...matrix.value,
    [capId]: { ...matrix.value[capId], [role]: next },
  };
  saved.value = false;
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 48rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Permissions</h1>
      <p class="fg-3 mb-0">Capabilities granted to each role. Owner always has full access.</p>
    </header>

    <div class="border overflow-auto" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead style="min-width: 14rem">Capability</TableHead>
            <TableHead v-for="role in roles" :key="role" class="text-center" style="width: 6rem">{{ role }}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="cap in capabilities" :key="cap.id">
            <TableCell class="small fw-medium">{{ cap.label }}</TableCell>
            <TableCell v-for="role in roles" :key="role" class="text-center">
              <Checkbox
                :model-value="matrix[cap.id][role]"
                :aria-label="`${cap.label} for ${role}`"
                @update:model-value="(checked) => toggle(cap.id, role, !!checked)"
              />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <div class="d-flex align-items-center gap-3">
      <Button type="button" @click="saved = true">Save permissions</Button>
      <span v-if="saved" role="status" class="fg-3 small">Permissions saved.</span>
    </div>
  </main>
</template>
