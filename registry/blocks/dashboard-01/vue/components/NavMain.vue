<script setup lang="ts">
import type { Component } from "vue";
import { CirclePlus, Mail } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

defineProps<{
  items: {
    title: string;
    url: string;
    icon?: Component;
  }[];
}>();
</script>

<template>
  <SidebarGroup>
    <SidebarGroupContent class="d-flex flex-column gap-3">
      <SidebarMenu>
        <SidebarMenuItem :class="['d-flex align-items-center gap-3', $style.create]">
          <SidebarMenuButton tooltip="Quick Create">
            <CirclePlus />
            <span>Quick Create</span>
          </SidebarMenuButton>
          <Button size="icon" variant="outline" class="flex-shrink-0 sidebar-icon-hidden" style="width: 2rem; height: 2rem">
            <Mail />
            <span class="visually-hidden">Inbox</span>
          </Button>
        </SidebarMenuItem>
      </SidebarMenu>
      <SidebarMenu>
        <SidebarMenuItem v-for="item in items" :key="item.title">
          <SidebarMenuButton :tooltip="item.title">
            <component :is="item.icon" v-if="item.icon" />
            <span>{{ item.title }}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
</template>

<style module>
/* shadcn's Quick Create button: the primary color instead of the sidebar's hover color. */
@layer custom {
  .create > :global(.sidebar-menu-button) {
    min-width: 2rem;
    color: var(--primary-foreground);
    background-color: var(--primary);
    transition: background-color 0.2s linear;

    &:hover,
    &:active {
      color: var(--primary-foreground);
      background-color: color-mix(in oklab, var(--primary) 90%, transparent);
    }
  }
}
</style>
