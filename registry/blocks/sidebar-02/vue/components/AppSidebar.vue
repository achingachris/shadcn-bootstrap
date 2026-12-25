<script setup lang="ts">
import { ChevronRight } from "@lucide/vue";

import SearchForm from "@/components/SearchForm.vue";
import VersionSwitcher from "@/components/VersionSwitcher.vue";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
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
  SidebarRail,
} from "@/components/ui/sidebar";

// Sidebar's props (side, variant, collapsible) fall through to it, as React's AppSidebar spreads them.
// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).

// This is sample data.
const data = {
  versions: ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"],
  navMain: [
    {
      title: "Getting Started",
      url: "#",
      items: [
        { title: "Installation", url: "#" },
        { title: "Project Structure", url: "#" },
      ],
    },
    {
      title: "Build Your Application",
      url: "#",
      items: [
        { title: "Routing", url: "#" },
        { title: "Data Fetching", url: "#", isActive: true },
        { title: "Rendering", url: "#" },
        { title: "Caching", url: "#" },
        { title: "Styling", url: "#" },
        { title: "Optimizing", url: "#" },
        { title: "Configuring", url: "#" },
        { title: "Testing", url: "#" },
        { title: "Authentication", url: "#" },
        { title: "Deploying", url: "#" },
        { title: "Upgrading", url: "#" },
        { title: "Examples", url: "#" },
      ],
    },
    {
      title: "API Reference",
      url: "#",
      items: [
        { title: "Components", url: "#" },
        { title: "File Conventions", url: "#" },
        { title: "Functions", url: "#" },
        { title: "next.config.js Options", url: "#" },
        { title: "CLI", url: "#" },
        { title: "Edge Runtime", url: "#" },
      ],
    },
    {
      title: "Architecture",
      url: "#",
      items: [
        { title: "Accessibility", url: "#" },
        { title: "Fast Refresh", url: "#" },
        { title: "Next.js Compiler", url: "#" },
        { title: "Supported Browsers", url: "#" },
        { title: "Turbopack", url: "#" },
      ],
    },
    {
      title: "Community",
      url: "#",
      items: [{ title: "Contribution Guide", url: "#" }],
    },
  ],
};
</script>

<template>
  <Sidebar>
    <SidebarHeader>
      <VersionSwitcher :versions="data.versions" :default-version="data.versions[0]" />
      <SearchForm />
    </SidebarHeader>
    <SidebarContent class="gap-0">
      <!-- We create a collapsible SidebarGroup for each parent. -->
      <Collapsible v-for="item in data.navMain" :key="item.title" :title="item.title" default-open>
        <SidebarGroup>
          <SidebarGroupLabel :as="CollapsibleTrigger" :class="['fs-sm', $style.label]">
            {{ item.title }}
            <ChevronRight class="collapsible-icon ms-auto" style="--sb-collapsible-icon-rotate: 90deg" />
          </SidebarGroupLabel>
          <CollapsibleContent>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem v-for="sub in item.items" :key="sub.title">
                  <SidebarMenuButton as="a" :href="sub.url" :is-active="sub.isActive">{{ sub.title }}</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </CollapsibleContent>
        </SidebarGroup>
      </Collapsible>
    </SidebarContent>
    <SidebarRail />
  </Sidebar>
</template>

<style module>
/* The group labels are collapsible triggers: full-color text and a hover background, like
   shadcn's text-sidebar-foreground hover:bg-sidebar-accent. */
@layer custom {
  :global(.sidebar-group-label).label {
    color: var(--sidebar-foreground);
  }

  :global(.sidebar-group-label).label:hover {
    color: var(--sidebar-accent-foreground);
    background-color: var(--sidebar-accent);
  }
}
</style>
