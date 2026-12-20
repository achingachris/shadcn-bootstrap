<script setup lang="ts">
import { shallowRef, type Component } from "vue";
import { ChevronsUpDown, Plus } from "@lucide/vue";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

type Team = { name: string; logo: Component; plan: string };

const props = defineProps<{ teams: Team[] }>();

// shallowRef: the team holds an icon component, which Vue shouldn't make reactive.
const activeTeam = shallowRef<Team | undefined>(props.teams[0]);

// type="button" on a trigger rendered `as` a sidebar part: the trigger only sets a type on a plain <button>.
</script>

<template>
  <SidebarMenu v-if="activeTeam">
    <SidebarMenuItem>
      <DropdownMenu>
        <!-- Below the button on phones, beside the sidebar from md up. -->
        <DropdownMenuTrigger
          :as="SidebarMenuButton"
          type="button"
          size="lg"
          data-bs-placement="bottom-start md:end-start"
          data-bs-offset="0,4"
          data-bs-strategy="fixed"
        >
          <span
            class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-6"
            style="width: 2rem; height: 2rem; color: var(--sidebar-primary-foreground); background-color: var(--sidebar-primary)"
          >
            <component :is="activeTeam.logo" :size="16" />
          </span>
          <span class="d-grid flex-grow-1 text-start fs-sm lh-sm" style="min-width: 0">
            <span class="text-truncate fw-medium">{{ activeTeam.name }}</span>
            <span class="text-truncate fs-xs">{{ activeTeam.plan }}</span>
          </span>
          <ChevronsUpDown class="ms-auto" />
        </DropdownMenuTrigger>
        <DropdownMenuContent class="rounded-6" style="min-width: 14rem">
          <DropdownMenuLabel class="fs-xs fg-3">Teams</DropdownMenuLabel>
          <DropdownMenuItem
            v-for="(team, index) in teams"
            :key="team.name"
            class="gap-3 p-3"
            @click="activeTeam = team"
          >
            <span
              class="d-flex align-items-center justify-content-center rounded-5 border"
              style="width: 1.5rem; height: 1.5rem"
            >
              <component :is="team.logo" :size="14" />
            </span>
            {{ team.name }}
            <DropdownMenuShortcut>⌘{{ index + 1 }}</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem class="gap-3 p-3">
            <span
              class="d-flex align-items-center justify-content-center rounded-5 border"
              style="width: 1.5rem; height: 1.5rem"
            >
              <Plus />
            </span>
            <span class="fw-medium fg-3">Add team</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  </SidebarMenu>
</template>
