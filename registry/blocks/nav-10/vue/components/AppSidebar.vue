<script setup lang="ts">
import { Calendar, FolderKanban, House, Inbox, Settings, type LucideIcon } from "@lucide/vue";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

const items: { title: string; href: string; icon: LucideIcon; active?: boolean }[] = [
  { title: "Home", href: "#", icon: House, active: true },
  { title: "Inbox", href: "#", icon: Inbox },
  { title: "Projects", href: "#", icon: FolderKanban },
  { title: "Calendar", href: "#", icon: Calendar },
  { title: "Settings", href: "#", icon: Settings },
];
</script>

<template>
  <Sidebar collapsible="icon">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" as="a" href="#" tooltip="Acme">
            <span
              class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-6"
              style="width: 2rem; height: 2rem; color: var(--sidebar-primary-foreground); background-color: var(--sidebar-primary)"
            >A</span>
            <span class="fw-medium">Acme</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in items" :key="item.title">
              <SidebarMenuButton as="a" :href="item.href" :is-active="item.active" :tooltip="item.title">
                <component :is="item.icon" />
                <span>{{ item.title }}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
    <SidebarRail />
  </Sidebar>
</template>
