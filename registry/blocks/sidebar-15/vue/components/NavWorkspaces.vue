<script setup lang="ts">
import { ChevronRight, Ellipsis, Plus } from "@lucide/vue";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

// The Collapsible sits inside the menu item (a <div> can't be a child of the menu's <ul>), so it
// holds only the chevron that opens it and the pages; the plus action stays a direct child of the item.
// type="button" on a trigger rendered `as` a sidebar part: the trigger only sets a type on a plain <button>.
// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
defineProps<{
  workspaces: {
    name: string;
    emoji: string;
    pages: {
      name: string;
      emoji: string;
    }[];
  }[];
}>();
</script>

<template>
  <SidebarGroup>
    <SidebarGroupLabel>Workspaces</SidebarGroupLabel>
    <SidebarGroupContent>
      <SidebarMenu>
        <SidebarMenuItem v-for="workspace in workspaces" :key="workspace.name">
          <SidebarMenuButton as="a" href="#">
            <span>{{ workspace.emoji }}</span>
            <span>{{ workspace.name }}</span>
          </SidebarMenuButton>
          <SidebarMenuAction show-on-hover>
            <Plus />
            <span class="visually-hidden">Add page</span>
          </SidebarMenuAction>
          <Collapsible>
            <CollapsibleTrigger
              :as="SidebarMenuAction"
              type="button"
              show-on-hover
              style="inset-inline-start: 0.5rem; color: var(--sidebar-accent-foreground); background-color: var(--sidebar-accent)"
            >
              <ChevronRight class="collapsible-icon" style="--sb-collapsible-icon-rotate: 90deg" />
              <span class="visually-hidden">Toggle</span>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenuSub>
                <SidebarMenuSubItem v-for="page in workspace.pages" :key="page.name">
                  <SidebarMenuSubButton href="#">
                    <span>{{ page.emoji }}</span>
                    <span>{{ page.name }}</span>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              </SidebarMenuSub>
            </CollapsibleContent>
          </Collapsible>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton class="fg-3">
            <Ellipsis />
            <span>More</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
</template>
