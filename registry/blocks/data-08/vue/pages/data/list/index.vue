<script setup lang="ts">
import { ref } from "vue";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const contacts = [
  { name: "Amara Osei", initials: "AO", email: "amara@acme.io", role: "Owner", status: "Active" },
  { name: "Noah Kim", initials: "NK", email: "noah@acme.io", role: "Admin", status: "Active" },
  { name: "Priya Nair", initials: "PN", email: "priya@acme.io", role: "Editor", status: "Active" },
  { name: "Tomasz Kowalski", initials: "TK", email: "tomasz@acme.io", role: "Editor", status: "Invited" },
  { name: "Claire Dubois", initials: "CD", email: "claire@acme.io", role: "Viewer", status: "Active" },
];

const showAvatars = ref(true);
const compact = ref(false);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 52rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Directory</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Simple and avatar list</h1>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <Button type="button" size="sm" :variant="showAvatars ? 'secondary' : 'outline'" @click="showAvatars = !showAvatars">
          {{ showAvatars ? "Avatars: On" : "Avatars: Off" }}
        </Button>
        <Button type="button" size="sm" :variant="compact ? 'secondary' : 'outline'" @click="compact = !compact">
          {{ compact ? "Compact" : "Comfortable" }}
        </Button>
      </div>
    </header>

    <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
      <li
        v-for="(person, idx) in contacts"
        :key="person.email"
        :class="[
          'px-4',
          compact ? 'py-2' : 'py-3',
          'd-flex flex-wrap align-items-center justify-content-between gap-3',
          { 'border-top': idx > 0 },
        ]"
      >
        <div class="d-flex align-items-center gap-3">
          <Avatar v-if="showAvatars">
            <AvatarFallback>{{ person.initials }}</AvatarFallback>
          </Avatar>
          <div>
            <span class="fw-medium d-block small">{{ person.name }}</span>
            <span class="fg-3 small">{{ person.email }}</span>
          </div>
        </div>
        <div class="d-flex align-items-center gap-2">
          <span class="fg-3 small">{{ person.role }}</span>
          <Badge :variant="person.status === 'Active' ? 'outline' : 'secondary'">{{ person.status }}</Badge>
        </div>
      </li>
    </ul>
  </main>
</template>
