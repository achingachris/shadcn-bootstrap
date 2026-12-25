<script setup lang="ts">
import { ChevronRight, type LucideIcon } from "@lucide/vue";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

// Bootstrap's collapse plugin opens each item (data-bs-toggle="collapse" on the button), so these
// buttons can't also carry a data-bs-toggle="tooltip" and show no tooltip while collapsed to icons.
// type="button" on a trigger rendered `as` a sidebar part: the trigger only sets a type on a plain <button>.
// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
defineProps<{
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
    isActive?: boolean;
    items?: { title: string; url: string }[];
  }[];
}>();
</script>

<template>
  <SidebarGroup>
    <SidebarGroupLabel>Platform</SidebarGroupLabel>
    <SidebarMenu>
      <SidebarMenuItem v-for="item in items" :key="item.title">
        <Collapsible :default-open="item.isActive">
          <CollapsibleTrigger :as="SidebarMenuButton" type="button">
            <component :is="item.icon" v-if="item.icon" />
            <span>{{ item.title }}</span>
            <ChevronRight class="collapsible-icon ms-auto" style="--sb-collapsible-icon-rotate: 90deg" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub>
              <SidebarMenuSubItem v-for="subItem in item.items" :key="subItem.title">
                <SidebarMenuSubButton :href="subItem.url">
                  <span>{{ subItem.title }}</span>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            </SidebarMenuSub>
          </CollapsibleContent>
        </Collapsible>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarGroup>
</template>
