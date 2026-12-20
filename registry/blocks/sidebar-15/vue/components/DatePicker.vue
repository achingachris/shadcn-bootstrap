<script setup lang="ts">
import { Calendar } from "@/components/ui/calendar";
import { SidebarGroup, SidebarGroupContent } from "@/components/ui/sidebar";
</script>

<template>
  <SidebarGroup class="px-0">
    <SidebarGroupContent>
      <Calendar :class="$style.calendar" />
    </SidebarGroupContent>
  </SidebarGroup>
</template>

<style module>
/* The calendar fills the sidebar's width (Bootstrap's inline calendar is only as wide as its
   min width), without our Calendar's card border, and today's date takes the sidebar's primary
   colors, like shadcn's [&_[role=gridcell]]:w-[33px] [&_[role=gridcell].bg-accent]:bg-sidebar-primary. */
@layer custom {
  .calendar[data-vc="calendar"],
  .calendar [data-vc="calendar"] {
    --bs-datepicker-min-width: 0;
    --bs-datepicker-border-width: 0;
    --bs-datepicker-border-radius: 0;
    --bs-datepicker-day-today-bg: var(--sidebar-primary);
    --bs-datepicker-day-today-color: var(--sidebar-primary-foreground);

    width: 100%;
  }
}
</style>
