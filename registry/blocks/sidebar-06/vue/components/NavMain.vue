<script setup lang="ts">
import { Ellipsis, type LucideIcon } from "@lucide/vue";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarGroup, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

defineProps<{
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
    isActive?: boolean;
    items?: { title: string; url: string }[];
  }[];
}>();

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <SidebarGroup>
    <SidebarMenu>
      <SidebarMenuItem v-for="item in items" :key="item.title">
        <DropdownMenu>
          <!-- Below the button on phones, beside the sidebar from md up. "fixed" lets the menu
               leave the sidebar's scroll area. type="button": the trigger's own type is dropped
               when it renders another component. -->
          <DropdownMenuTrigger
            :as="SidebarMenuButton"
            type="button"
            data-bs-placement="bottom-end md:end-start"
            data-bs-strategy="fixed"
          >
            {{ item.title }} <Ellipsis class="ms-auto" />
          </DropdownMenuTrigger>
          <DropdownMenuContent v-if="item.items?.length" class="rounded-6" style="min-width: 14rem">
            <DropdownMenuItem v-for="sub in item.items" :key="sub.title" as="a" :href="sub.url">
              {{ sub.title }}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarGroup>
</template>
