<script setup lang="ts">
import { defineComponent, h, type Component, type PropType } from "vue";
import { ChevronRight, File, Folder } from "@lucide/vue";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarRail,
} from "@/components/ui/sidebar";

// Sidebar's props (side, variant, collapsible) fall through to it, as React's AppSidebar spreads them.

// This is sample data.
const data = {
  changes: [
    { file: "README.md", state: "M" },
    { file: "api/hello/route.ts", state: "U" },
    { file: "app/layout.tsx", state: "M" },
  ],
  tree: [
    ["app", ["api", ["hello", ["route.ts"]], "page.tsx", "layout.tsx", ["blog", ["page.tsx"]]]],
    ["components", ["ui", "button.tsx", "card.tsx"], "header.tsx", "footer.tsx"],
    ["lib", ["util.ts"]],
    ["public", "favicon.ico", "vercel.svg"],
    ".eslintrc.json",
    ".gitignore",
    "next.config.js",
    "tailwind.config.js",
    "package.json",
    "README.md",
  ] as TreeItem[],
};

type TreeItem = string | TreeItem[];

// shadcn renders a file's button straight into the list; here it sits in an item, so the
// list only holds <li> elements.
// Tree renders itself for each folder, so it is a render function in this file, as React's Tree is a
// function next to AppSidebar. type="button" on a trigger rendered `as` a sidebar part: the trigger
// only sets a type on a plain <button>.
const Tree: Component = defineComponent({
  name: "Tree",
  props: {
    item: { type: [String, Array] as PropType<TreeItem>, required: true },
  },
  setup(props) {
    return () => {
      const [name, ...items] = (Array.isArray(props.item) ? props.item : [props.item]) as [string, ...TreeItem[]];

      if (!items.length) {
        const isActive = name === "button.tsx";
        return h(SidebarMenuItem, null, () =>
          h(SidebarMenuButton, { isActive, class: isActive ? "bg-transparent" : undefined }, () => [h(File), name]),
        );
      }

      return h(SidebarMenuItem, null, () =>
        h(Collapsible, { defaultOpen: name === "components" || name === "ui" }, () => [
          h(CollapsibleTrigger, { as: SidebarMenuButton, type: "button" }, () => [
            h(ChevronRight, { class: "collapsible-icon", style: { "--sb-collapsible-icon-rotate": "90deg" } }),
            h(Folder),
            name,
          ]),
          h(CollapsibleContent, null, () =>
            h(SidebarMenuSub, null, () => items.map((subItem, index) => h(Tree, { key: index, item: subItem }))),
          ),
        ]),
      );
    };
  },
});
</script>

<template>
  <Sidebar>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Changes</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="(item, index) in data.changes" :key="index">
              <SidebarMenuButton>
                <File />
                {{ item.file }}
              </SidebarMenuButton>
              <SidebarMenuBadge>{{ item.state }}</SidebarMenuBadge>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupLabel>Files</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <Tree v-for="(item, index) in data.tree" :key="index" :item="item" />
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
    <SidebarRail />
  </Sidebar>
</template>
