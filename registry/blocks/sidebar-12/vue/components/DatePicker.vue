<script setup lang="ts">
import { Calendar } from "@/components/ui/calendar";
import { SidebarGroup, SidebarGroupContent } from "@/components/ui/sidebar";
</script>

<template>
  <SidebarGroup class="px-0">
    <SidebarGroupContent>
      <Calendar :class="$style.picker" />
    </SidebarGroupContent>
  </SidebarGroup>
</template>

<style module>
/* The calendar fills the sidebar's width (shadcn's 33px cells) without the bordered panel it has
   on its own, and today takes the sidebar's primary color. Its minimum widths (16.5rem, and a
   240px column) are more than the 16rem sidebar holds. */
@layer custom {
  .picker:global(.calendar) :global([data-vc="calendar"]) {
    --bs-datepicker-day-today-bg: var(--sidebar-primary);
    --bs-datepicker-day-today-color: var(--sidebar-primary-foreground);

    width: 100%;
    min-width: 0;
    border: 0;
    border-radius: 0;
  }

  .picker :global([data-vc="column"]) {
    min-width: 0;
  }
}
</style>
