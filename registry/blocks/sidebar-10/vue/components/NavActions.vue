<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef, type ComponentPublicInstance } from "vue";
import {
  ArrowDown,
  ArrowUp,
  Bell,
  ChartLine,
  Copy,
  CornerUpLeft,
  CornerUpRight,
  Ellipsis,
  FileText,
  GalleryVerticalEnd,
  Link,
  Settings2,
  Star,
  Trash,
} from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const data = [
  [
    { label: "Customize Page", icon: Settings2 },
    { label: "Turn into wiki", icon: FileText },
  ],
  [
    { label: "Copy Link", icon: Link },
    { label: "Duplicate", icon: Copy },
    { label: "Move to", icon: CornerUpRight },
    { label: "Move to Trash", icon: Trash },
  ],
  [
    { label: "Undo", icon: CornerUpLeft },
    { label: "View analytics", icon: ChartLine },
    { label: "Version History", icon: GalleryVerticalEnd },
    { label: "Show delete pages", icon: Trash },
    { label: "Notifications", icon: Bell },
  ],
  [
    { label: "Import", icon: ArrowUp },
    { label: "Export", icon: ArrowDown },
  ],
];

// shadcn's h-7 w-7 icon buttons.
const iconButton = { "--bs-btn-min-height": "1.75rem", height: "1.75rem" };

const isOpen = ref(false);
// A different name from the ref key, so Vue does not also try to assign the template ref to this binding.
const popoverContent = useTemplateRef<ComponentPublicInstance>("content");
const triggerStyle = computed(() => (isOpen.value ? { ...iconButton, backgroundColor: "var(--accent)" } : iconButton));

// Our Popover is a native popover with no `open` prop: open it once mounted, as shadcn does,
// and follow its toggle event to highlight the trigger while it's open.
onMounted(() => {
  const popover = popoverContent.value?.$el as HTMLElement | undefined;
  if (popover && !popover.matches(":popover-open")) popover.showPopover();
});

function onToggle(event: Event) {
  isOpen.value = (event as ToggleEvent).newState === "open";
}
</script>

<template>
  <div class="d-flex align-items-center gap-3 fs-sm">
    <div class="d-none fw-medium fg-3 md:d-inline-block">Edit Oct 08</div>
    <Button variant="ghost" size="icon" :style="iconButton">
      <Star />
      <span class="visually-hidden">Add to favorites</span>
    </Button>
    <Popover>
      <PopoverTrigger :as="Button" variant="ghost" size="icon" :style="triggerStyle">
        <Ellipsis />
        <span class="visually-hidden">More actions</span>
      </PopoverTrigger>
      <PopoverContent
        ref="content"
        align="end"
        class="overflow-hidden rounded-6 p-0"
        style="width: 14rem"
        @toggle="onToggle"
      >
        <Sidebar collapsible="none" :class="$style.inPopover">
          <SidebarContent>
            <SidebarGroup v-for="(group, index) in data" :key="index" :class="$style.group">
              <SidebarGroupContent class="gap-0">
                <SidebarMenu>
                  <SidebarMenuItem v-for="(item, itemIndex) in group" :key="itemIndex">
                    <SidebarMenuButton>
                      <component :is="item.icon" /> <span>{{ item.label }}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      </PopoverContent>
    </Popover>
  </div>
</template>

<style module>
/* The sidebar inside the popover: shadcn's bg-transparent, and none of the page column's width
   or sticky position (the sidebar puts those on its inner element). */
@layer custom {
  .inPopover:global(.sidebar[data-variant]) > :global(.sidebar-inner) {
    position: static;
    width: auto;
    max-height: none;
    margin: 0;
    background-color: transparent;
  }

  /* shadcn's border-b last:border-none on each group. */
  .group:not(:last-child) {
    border-block-end: 1px solid var(--border);
  }
}
</style>
