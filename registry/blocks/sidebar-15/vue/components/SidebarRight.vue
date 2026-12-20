<script setup lang="ts">
import { Plus } from "@lucide/vue";

import Calendars from "@/components/Calendars.vue";
import DatePicker from "@/components/DatePicker.vue";
import NavUser from "@/components/NavUser.vue";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/placeholder.svg",
  },
  calendars: [
    {
      name: "My Calendars",
      items: ["Personal", "Work", "Family"],
    },
    {
      name: "Favorites",
      items: ["Holidays", "Birthdays"],
    },
    {
      name: "Other",
      items: ["Travel", "Reminders", "Deadlines"],
    },
  ],
};

// side="right" (shadcn leaves it out): the sidebar CSS then makes the column sticky, one screen
// tall and bordered on its start side (shadcn's sticky top-0 h-svh border-l), so only the
// breakpoint is set here. Attributes given to <SidebarRight> fall through to the Sidebar, as
// React's props do.
</script>

<template>
  <Sidebar side="right" collapsible="none" class="d-none lg:d-flex">
    <SidebarHeader class="border-bottom" style="height: 4rem; border-color: var(--sidebar-border)">
      <NavUser :user="data.user" />
    </SidebarHeader>
    <SidebarContent>
      <DatePicker />
      <SidebarSeparator class="mx-0" />
      <Calendars :calendars="data.calendars" />
    </SidebarContent>
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton>
            <Plus />
            <span>New Calendar</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  </Sidebar>
</template>
