<script setup lang="ts">
import { h, ref, type VNode } from "vue";
import { ChevronDown, ChevronRight, FileCode, Folder, FolderOpen } from "@lucide/vue";
import { Button } from "@/components/ui/button";

interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
}

const tree: TreeNode[] = [
  {
    id: "packages",
    name: "packages",
    children: [
      {
        id: "css",
        name: "css",
        children: [
          { id: "bridge", name: "_bridge.scss" },
          { id: "layers", name: "_layers.scss" },
          { id: "themes", name: "themes.mjs" },
        ],
      },
    ],
  },
  {
    id: "registry",
    name: "registry",
    children: [
      { id: "catalog", name: "catalog.json" },
      { id: "schema", name: "schema.json" },
      {
        id: "blocks",
        name: "blocks",
        children: [
          { id: "app-shell", name: "app-shell-01/page.tsx" },
          { id: "dashboard", name: "dashboard-01/page.tsx" },
        ],
      },
    ],
  },
];

const allFolders = ["packages", "css", "registry", "blocks"];

const openIds = ref<string[]>(["packages", "css", "registry"]);
const selected = ref("bridge");

const toggle = (id: string) => {
  openIds.value = openIds.value.includes(id) ? openIds.value.filter((item) => item !== id) : [...openIds.value, id];
};

// The tree renders itself for each open folder, so it is a render function in this file, as React's
// renderNodes is a function inside the page.
function renderNodes(nodes: TreeNode[], depth = 0): VNode {
  return h(
    "ul",
    { role: depth === 0 ? "tree" : "group", class: "list-unstyled mb-0" },
    nodes.map((node) => {
      const isBranch = Boolean(node.children?.length);
      const isOpen = openIds.value.includes(node.id);
      const isSelected = selected.value === node.id;
      return h(
        "li",
        { key: node.id, role: "treeitem", "aria-expanded": isBranch ? isOpen : undefined, "aria-selected": isSelected },
        [
          h(
            "button",
            {
              type: "button",
              onClick: () => {
                selected.value = node.id;
                if (isBranch) toggle(node.id);
              },
              class: [
                "w-100 text-start border-0 d-flex align-items-center gap-2 py-2 px-3 small",
                isSelected ? "bg-1 fw-semibold" : "bg-transparent",
              ],
              style: { paddingInlineStart: `${depth * 1.25 + 0.75}rem`, cursor: "pointer" },
            },
            [
              isBranch
                ? h(isOpen ? ChevronDown : ChevronRight, { size: 14, "aria-hidden": "true" })
                : h("span", { style: { width: "14px" } }),
              isBranch
                ? h(isOpen ? FolderOpen : Folder, { size: 15, "aria-hidden": "true" })
                : h(FileCode, { size: 15, class: "fg-3", "aria-hidden": "true" }),
              h("span", { class: "font-monospace" }, node.name),
            ],
          ),
          isBranch && isOpen ? renderNodes(node.children!, depth + 1) : null,
        ],
      );
    }),
  );
}

const TreeNodes = () => renderNodes(tree);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 44rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
      <div>
        <p class="fg-3 small mb-1">Repository tree</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Tree view</h1>
      </div>
      <div class="d-flex gap-2">
        <Button type="button" size="sm" variant="outline" @click="openIds = allFolders">Expand all</Button>
        <Button type="button" size="sm" variant="outline" @click="openIds = []">Collapse all</Button>
      </div>
    </header>

    <div class="border py-2" style="border-radius: var(--radius)">
      <TreeNodes />
    </div>
  </main>
</template>
