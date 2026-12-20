<script setup lang="ts">
import {
  BookOpen,
  Bot,
  ChartPie,
  Command,
  Frame,
  LifeBuoy,
  Map,
  Send,
  Settings2,
  SquareTerminal,
} from "@lucide/vue";

import NavMain from "@/components/NavMain.vue";
import NavProjects from "@/components/NavProjects.vue";
import NavSecondary from "@/components/NavSecondary.vue";
import NavUser from "@/components/NavUser.vue";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
// Attributes given to <AppSidebar> fall through to the Sidebar, as React's props do.

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/placeholder.svg",
  },
  navMain: [
    {
      title: "Playground",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        { title: "History", url: "#" },
        { title: "Starred", url: "#" },
        { title: "Settings", url: "#" },
      ],
    },
    {
      title: "Models",
      url: "#",
      icon: Bot,
      items: [
        { title: "Genesis", url: "#" },
        { title: "Explorer", url: "#" },
        { title: "Quantum", url: "#" },
      ],
    },
    {
      title: "Documentation",
      url: "#",
      icon: BookOpen,
      items: [
        { title: "Introduction", url: "#" },
        { title: "Get Started", url: "#" },
        { title: "Tutorials", url: "#" },
        { title: "Changelog", url: "#" },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        { title: "General", url: "#" },
        { title: "Team", url: "#" },
        { title: "Billing", url: "#" },
        { title: "Limits", url: "#" },
      ],
    },
  ],
  navSecondary: [
    { title: "Support", url: "#", icon: LifeBuoy },
    { title: "Feedback", url: "#", icon: Send },
  ],
  projects: [
    { name: "Design Engineering", url: "#", icon: Frame },
    { name: "Sales & Marketing", url: "#", icon: ChartPie },
    { name: "Travel", url: "#", icon: Map },
  ],
};
</script>

<template>
  <Sidebar :class="$style.root">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" as="a" href="#">
            <span
              class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-6"
              style="width: 2rem; height: 2rem; color: var(--sidebar-primary-foreground); background-color: var(--sidebar-primary)"
            >
              <Command :size="16" />
            </span>
            <span class="d-grid flex-grow-1 text-start fs-sm lh-sm" style="min-width: 0">
              <span class="text-truncate fw-medium">Acme Inc</span>
              <span class="text-truncate fs-xs">Enterprise</span>
            </span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
    <SidebarContent>
      <NavMain :items="data.navMain" />
      <NavProjects :projects="data.projects" />
      <NavSecondary :items="data.navSecondary" class="mt-auto" />
    </SidebarContent>
    <SidebarFooter>
      <NavUser :user="data.user" />
    </SidebarFooter>
  </Sidebar>
</template>

<style module>
/* The column sits below the sticky site header (--header-height, set on the page), like shadcn's
   top-(--header-height) h-[calc(100svh-var(--header-height))]. */
@layer custom {
  @media (width >= 768px) {
    .root > :global(.sidebar-inner) {
      top: var(--header-height);
      max-height: calc(100svh - var(--header-height));
    }
  }
}
</style>
