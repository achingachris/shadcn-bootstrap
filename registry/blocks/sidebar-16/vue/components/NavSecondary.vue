<script setup lang="ts">
import type { LucideIcon } from "@lucide/vue";

import { SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

// Attributes given to <NavSecondary> (class="mt-auto") fall through to the SidebarGroup, as React's props do.
defineProps<{
  items: {
    title: string;
    url: string;
    icon: LucideIcon;
  }[];
}>();

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <SidebarGroup>
    <SidebarGroupContent>
      <SidebarMenu>
        <SidebarMenuItem v-for="item in items" :key="item.title">
          <SidebarMenuButton as="a" :href="item.url" size="sm">
            <component :is="item.icon" />
            <span>{{ item.title }}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
</template>
