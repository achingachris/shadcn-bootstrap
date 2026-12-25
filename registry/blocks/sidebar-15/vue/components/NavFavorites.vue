<script setup lang="ts">
import { ArrowUpRight, Ellipsis, Link, StarOff, Trash } from "@lucide/vue";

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
  favorites: {
    name: string;
    url: string;
    emoji: string;
  }[];
}>();
</script>

<template>
  <SidebarGroup class="sidebar-icon-hidden">
    <SidebarGroupLabel>Favorites</SidebarGroupLabel>
    <SidebarMenu>
      <SidebarMenuItem v-for="item in favorites" :key="item.name">
        <SidebarMenuButton as="a" :href="item.url" :title="item.name">
          <span>{{ item.emoji }}</span>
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
          <DropdownMenuContent class="rounded-6" style="width: 14rem">
            <DropdownMenuItem>
              <StarOff class="fg-3" />
              <span>Remove from Favorites</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Link class="fg-3" />
              <span>Copy Link</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ArrowUpRight class="fg-3" />
              <span>Open in New Tab</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Trash class="fg-3" />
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
