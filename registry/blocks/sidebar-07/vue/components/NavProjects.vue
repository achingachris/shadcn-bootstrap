<script setup lang="ts">
import { Ellipsis, Folder, Forward, Trash, type LucideIcon } from "@lucide/vue";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

// type="button" on a trigger rendered `as` a sidebar part: the trigger only sets a type on a plain <button>.
// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
defineProps<{
  projects: {
    name: string;
    url: string;
    icon: LucideIcon;
  }[];
}>();
</script>

<template>
  <SidebarGroup class="sidebar-icon-hidden">
    <SidebarGroupLabel>Projects</SidebarGroupLabel>
    <SidebarMenu>
      <SidebarMenuItem v-for="item in projects" :key="item.name">
        <SidebarMenuButton as="a" :href="item.url">
          <component :is="item.icon" />
          <span>{{ item.name }}</span>
        </SidebarMenuButton>
        <DropdownMenu>
          <!-- Below the button on phones, beside the sidebar from md up. "fixed" lets the menu
               leave the sidebar's scroll area. -->
          <DropdownMenuTrigger
            :as="SidebarMenuAction"
            type="button"
            show-on-hover
            data-bs-placement="bottom-end md:end-start"
            data-bs-strategy="fixed"
          >
            <Ellipsis />
            <span class="visually-hidden">More</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent class="rounded-6" style="width: 12rem">
            <DropdownMenuItem>
              <Folder class="fg-3" />
              <span>View Project</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Forward class="fg-3" />
              <span>Share Project</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Trash class="fg-3" />
              <span>Delete Project</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton class="fg-3">
          <Ellipsis />
          <span>More</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarGroup>
</template>
