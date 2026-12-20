<script setup lang="ts">
import { BookOpen, FolderKanban, LayoutDashboard } from "@lucide/vue";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

const groups = [
  {
    title: "Workspace",
    icon: LayoutDashboard,
    href: "#",
    items: [
      { title: "Overview", href: "#" },
      { title: "Members", href: "#" },
      { title: "Billing", href: "#" },
    ],
  },
  {
    title: "Product",
    icon: FolderKanban,
    href: "#",
    items: [
      { title: "Roadmap", href: "#", active: true },
      { title: "Releases", href: "#" },
      { title: "Feedback", href: "#" },
    ],
  },
  {
    title: "Docs",
    icon: BookOpen,
    href: "#",
    items: [
      { title: "Guides", href: "#" },
      { title: "API", href: "#" },
    ],
  },
];
</script>

<template>
  <Sidebar>
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" as="a" href="#">
            <span
              class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-6"
              style="width: 2rem; height: 2rem; color: var(--sidebar-primary-foreground); background-color: var(--sidebar-primary)"
            >A</span>
            <span class="fw-medium">Acme docs</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Browse</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="group in groups" :key="group.title">
              <SidebarMenuButton as="a" :href="group.href">
                <component :is="group.icon" />
                <span>{{ group.title }}</span>
              </SidebarMenuButton>
              <SidebarMenuSub>
                <SidebarMenuSubItem v-for="item in group.items" :key="item.title">
                  <SidebarMenuSubButton :href="item.href" :is-active="item.active">
                    {{ item.title }}
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              </SidebarMenuSub>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
</template>
