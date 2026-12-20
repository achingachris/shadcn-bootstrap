<script setup lang="ts">
import { Check, ChevronRight } from "@lucide/vue";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";

// Each calendar is a group and a separator, side by side in the sidebar's content as React's
// fragment puts them, so this part has no root element of its own.
defineProps<{
  calendars: {
    name: string;
    items: string[];
  }[];
}>();
</script>

<template>
  <template v-for="(calendar, index) in calendars" :key="calendar.name">
    <SidebarGroup class="py-0">
      <Collapsible :default-open="index === 0">
        <SidebarGroupLabel :as="CollapsibleTrigger" :class="['w-100 fs-sm', $style.label]">
          {{ calendar.name }}
          <ChevronRight class="collapsible-icon ms-auto" style="--sb-collapsible-icon-rotate: 90deg" />
        </SidebarGroupLabel>
        <CollapsibleContent>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem v-for="(item, itemIndex) in calendar.items" :key="item">
                <SidebarMenuButton>
                  <span
                    class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-4"
                    :style="{
                      width: '1rem',
                      height: '1rem',
                      color: 'var(--sidebar-primary-foreground)',
                      border: `1px solid var(${itemIndex < 2 ? '--sidebar-primary' : '--sidebar-border'})`,
                      backgroundColor: itemIndex < 2 ? 'var(--sidebar-primary)' : undefined,
                    }"
                  >
                    <Check v-if="itemIndex < 2" :size="12" />
                  </span>
                  {{ item }}
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </CollapsibleContent>
      </Collapsible>
    </SidebarGroup>
    <SidebarSeparator class="mx-0" />
  </template>
</template>

<style module>
/* The group label as a full-strength collapsible trigger with a hover fill, like shadcn's
   text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground. */
@layer custom {
  .label:global(.sidebar-group-label) {
    color: var(--sidebar-foreground);
  }

  .label:global(.sidebar-group-label):hover {
    color: var(--sidebar-accent-foreground);
    background-color: var(--sidebar-accent);
  }
}
</style>
