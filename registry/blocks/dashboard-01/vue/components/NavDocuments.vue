<script setup lang="ts">
import type { Component } from "vue";
import { Ellipsis, Folder, Share, Trash } from "@lucide/vue";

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

defineProps<{
  items: {
    name: string;
    url: string;
    icon: Component;
  }[];
}>();
</script>

<template>
  <SidebarGroup class="sidebar-icon-hidden">
    <SidebarGroupLabel>Documents</SidebarGroupLabel>
    <SidebarMenu>
      <SidebarMenuItem v-for="item in items" :key="item.name">
        <SidebarMenuButton as="a" :href="item.url">
          <component :is="item.icon" />
          <span>{{ item.name }}</span>
        </SidebarMenuButton>
        <DropdownMenu>
          <!-- Below the button on phones, beside the sidebar from md up. "fixed" lets the menu
               leave the sidebar's scroll area. type="button" because DropdownMenuTrigger only sets it on
               a <button> it renders itself. -->
          <DropdownMenuTrigger
            :as="SidebarMenuAction"
            type="button"
            show-on-hover
            class="rounded-4"
            data-bs-placement="bottom-end md:end-start"
            data-bs-strategy="fixed"
          >
            <Ellipsis />
            <span class="visually-hidden">More</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent class="rounded-6" style="min-width: 6rem">
            <DropdownMenuItem>
              <Folder />
              <span>Open</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Share />
              <span>Share</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Trash />
              <span>Delete</span>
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
