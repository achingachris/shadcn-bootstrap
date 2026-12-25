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

// Each calendar is a group followed by a separator, side by side in the sidebar content, so this
// component renders a fragment (as React's does) rather than one root element.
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
        <SidebarGroupLabel :as="CollapsibleTrigger" :class="[$style.label, 'w-100 fs-sm']">
          {{ calendar.name }}
          <ChevronRight class="collapsible-icon ms-auto" style="--sb-collapsible-icon-rotate: 90deg" />
        </SidebarGroupLabel>
        <CollapsibleContent>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem v-for="(item, itemIndex) in calendar.items" :key="item">
                <SidebarMenuButton>
                  <span
                    :data-active="itemIndex < 2"
                    class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-1 border"
                    :style="{
                      width: '1rem',
                      height: '1rem',
                      color: 'var(--sidebar-primary-foreground)',
                      borderColor: itemIndex < 2 ? 'var(--sidebar-primary)' : 'var(--sidebar-border)',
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
