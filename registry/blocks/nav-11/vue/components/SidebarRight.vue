<script setup lang="ts">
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
} from "@/components/ui/sidebar";

const sections: { title: string; href: string; active?: boolean }[] = [
  { title: "Overview", href: "#", active: true },
  { title: "Tasks", href: "#" },
  { title: "Files", href: "#" },
  { title: "Activity", href: "#" },
];
</script>

<template>
  <Sidebar side="right" collapsible="none" class="d-none lg:d-flex">
    <SidebarHeader>
      <span class="px-2 fw-medium">Website redesign</span>
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>In this project</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in sections" :key="item.title">
              <SidebarMenuButton as="a" :href="item.href" :is-active="item.active">
                <span>{{ item.title }}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
</template>
