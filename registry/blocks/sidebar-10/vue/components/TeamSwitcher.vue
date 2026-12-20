<script setup lang="ts">
import { shallowRef } from "vue";
import { ChevronDown, Plus, type LucideIcon } from "@lucide/vue";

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

const props = defineProps<{
  teams: {
    name: string;
    logo: LucideIcon;
    plan: string;
  }[];
}>();

// shallowRef: the team holds an icon component, which must not be made reactive.
const activeTeam = shallowRef(props.teams[0]);
</script>

<template>
  <SidebarMenu v-if="activeTeam">
    <SidebarMenuItem>
      <DropdownMenu>
        <!-- type="button": rendered `as` another component, the trigger leaves the type to it. -->
        <DropdownMenuTrigger
          :as="SidebarMenuButton"
          type="button"
          class="w-fit px-2"
          data-bs-placement="bottom-start"
          data-bs-offset="0,4"
          data-bs-strategy="fixed"
        >
          <span
            class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-5"
            style="width: 1.25rem; height: 1.25rem; color: var(--sidebar-primary-foreground); background-color: var(--sidebar-primary);"
          >
            <component :is="activeTeam.logo" :size="12" />
          </span>
          <span class="text-truncate fw-medium">{{ activeTeam.name }}</span>
          <ChevronDown class="opacity-50" />
        </DropdownMenuTrigger>
        <DropdownMenuContent class="rounded-6" style="width: 16rem">
          <DropdownMenuLabel class="fs-xs fg-3">Teams</DropdownMenuLabel>
          <DropdownMenuItem
            v-for="(team, index) in props.teams"
            :key="team.name"
            class="gap-3 p-3"
            @click="activeTeam = team"
          >
            <span
              class="d-flex align-items-center justify-content-center rounded-1 border"
              style="width: 1.5rem; height: 1.5rem"
            >
              <component :is="team.logo" :size="16" />
            </span>
            {{ team.name }}
            <DropdownMenuShortcut>⌘{{ index + 1 }}</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem class="gap-3 p-3">
            <span
              class="d-flex align-items-center justify-content-center rounded-5 border bg-body"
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
