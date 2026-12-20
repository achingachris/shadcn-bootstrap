<script setup lang="ts">
import { ref } from "vue";
import { MoreHorizontal } from "@lucide/vue";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Member = {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: "Owner" | "Admin" | "Editor" | "Viewer";
  status: "Active" | "Invited";
};

const seed: Member[] = [
  { id: "1", name: "Amara Osei", email: "amara@northwind.com", initials: "AO", role: "Owner", status: "Active" },
  { id: "2", name: "Noah Kim", email: "noah@northwind.com", initials: "NK", role: "Admin", status: "Active" },
  { id: "3", name: "Priya Nair", email: "priya@northwind.com", initials: "PN", role: "Editor", status: "Active" },
  { id: "4", name: "Claire Dubois", email: "claire@northwind.com", initials: "CD", role: "Editor", status: "Active" },
  { id: "5", name: "Tomasz Kowalski", email: "tomasz@northwind.com", initials: "TK", role: "Viewer", status: "Invited" },
];

const members = ref(seed);

function remove(id: string) {
  members.value = members.value.filter((m) => m.id !== id);
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 56rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
      <div>
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Team members</h1>
        <p class="fg-3 mb-0">{{ members.length }} people in this workspace.</p>
      </div>
      <Button type="button">Invite member</Button>
    </header>

    <div class="border" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Member</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead class="text-end">{{ " " }}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="member in members" :key="member.id">
            <TableCell>
              <div class="d-flex align-items-center gap-3">
                <Avatar>
                  <AvatarFallback>{{ member.initials }}</AvatarFallback>
                </Avatar>
                <div>
                  <span class="fw-medium small d-block">{{ member.name }}</span>
                  <span class="fg-3 small">{{ member.email }}</span>
                </div>
              </div>
            </TableCell>
            <TableCell class="small">{{ member.role }}</TableCell>
            <TableCell>
              <Badge :variant="member.status === 'Active' ? 'outline' : 'secondary'">{{ member.status }}</Badge>
            </TableCell>
            <TableCell class="text-end">
              <span v-if="member.role === 'Owner'" class="fg-3 small">{{ " " }}</span>
              <DropdownMenu v-else>
                <DropdownMenuTrigger
                  :as="Button"
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  :aria-label="`Actions for ${member.name}`"
                  data-bs-placement="bottom-end"
                  data-bs-strategy="fixed"
                >
                  <MoreHorizontal :size="16" aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Change role</DropdownMenuItem>
                  <DropdownMenuItem>Resend invite</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive" @click="remove(member.id)">Remove</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  </main>
</template>
