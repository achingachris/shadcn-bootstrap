<script setup lang="ts">
import { ref } from "vue";

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const members = [
  { name: "Amara Osei", initials: "AO", role: "Owner" },
  { name: "Noah Kim", initials: "NK", role: "Design" },
  { name: "Priya Nair", initials: "PN", role: "Engineering" },
  { name: "Tomasz Kowalski", initials: "TK", role: "SRE" },
  { name: "Claire Dubois", initials: "CD", role: "Frontend" },
  { name: "Dev Patel", initials: "DP", role: "Finance" },
];

const expanded = ref(false);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 52rem">
    <header>
      <p class="fg-3 small mb-1">Collaborators</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Avatar group</h1>
    </header>

    <section class="border p-4 d-flex flex-column gap-4" style="border-radius: var(--radius)">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <p class="fw-medium mb-1">Design Systems Working Group</p>
          <p class="fg-3 small mb-0">{{ members.length }} active reviewers with write access.</p>
        </div>
        <div class="d-flex align-items-center gap-3">
          <AvatarGroup>
            <Avatar v-for="m in members.slice(0, 4)" :key="m.initials">
              <AvatarFallback>{{ m.initials }}</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+{{ members.length - 4 }}</AvatarGroupCount>
          </AvatarGroup>
          <Button type="button" size="sm" variant="outline" :aria-expanded="expanded" @click="expanded = !expanded">
            {{ expanded ? "Hide roster" : "View all" }}
          </Button>
        </div>
      </div>

      <div class="border-top pt-4 d-flex flex-wrap align-items-center gap-5">
        <div>
          <span class="fg-3 small d-block mb-2">Small</span>
          <AvatarGroup>
            <Avatar v-for="m in members.slice(0, 3)" :key="m.initials" size="sm">
              <AvatarFallback>{{ m.initials }}</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+3</AvatarGroupCount>
          </AvatarGroup>
        </div>
        <div>
          <span class="fg-3 small d-block mb-2">Large</span>
          <AvatarGroup>
            <Avatar v-for="m in members.slice(0, 3)" :key="m.initials" size="lg">
              <AvatarFallback>{{ m.initials }}</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+3</AvatarGroupCount>
          </AvatarGroup>
        </div>
      </div>

      <ul v-if="expanded" class="list-unstyled mb-0 border-top pt-3 d-flex flex-column gap-2">
        <li
          v-for="member in members"
          :key="member.name"
          class="d-flex align-items-center justify-content-between py-1 small"
        >
          <div class="d-flex align-items-center gap-2">
            <Avatar size="sm">
              <AvatarFallback>{{ member.initials }}</AvatarFallback>
            </Avatar>
            <span class="fw-medium">{{ member.name }}</span>
          </div>
          <Badge variant="outline">{{ member.role }}</Badge>
        </li>
      </ul>
    </section>
  </main>
</template>
