"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, FileCode, Folder, FolderOpen } from "lucide-react";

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

export default function Page() {
  const [openIds, setOpenIds] = useState<string[]>(["packages", "css", "registry"]);
  const [selected, setSelected] = useState("bridge");

  const toggle = (id: string) =>
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));

  const renderNodes = (nodes: TreeNode[], depth = 0) => (
    <ul role={depth === 0 ? "tree" : "group"} className="list-unstyled mb-0">
      {nodes.map((node) => {
        const isBranch = Boolean(node.children?.length);
        const isOpen = openIds.includes(node.id);
        const isSelected = selected === node.id;
        return (
          <li key={node.id} role="treeitem" aria-expanded={isBranch ? isOpen : undefined} aria-selected={isSelected}>
            <button
              type="button"
              onClick={() => {
                setSelected(node.id);
                if (isBranch) toggle(node.id);
              }}
              className={`w-100 text-start border-0 d-flex align-items-center gap-2 py-2 px-3 small ${
                isSelected ? "bg-1 fw-semibold" : "bg-transparent"
              }`}
              style={{ paddingInlineStart: `${depth * 1.25 + 0.75}rem`, cursor: "pointer" }}
            >
              {isBranch ? (
                isOpen ? <ChevronDown size={14} aria-hidden="true" /> : <ChevronRight size={14} aria-hidden="true" />
              ) : (
                <span style={{ width: 14 }} />
              )}
              {isBranch ? (
                isOpen ? <FolderOpen size={15} aria-hidden="true" /> : <Folder size={15} aria-hidden="true" />
              ) : (
                <FileCode size={15} className="fg-3" aria-hidden="true" />
              )}
              <span className="font-monospace">{node.name}</span>
            </button>
            {isBranch && isOpen ? renderNodes(node.children!, depth + 1) : null}
          </li>
        );
      })}
    </ul>
  );

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "44rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p className="fg-3 small mb-1">Repository tree</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Tree view
          </h1>
        </div>
        <div className="d-flex gap-2">
          <Button type="button" size="sm" variant="outline" onClick={() => setOpenIds(allFolders)}>
            Expand all
          </Button>
          <Button type="button" size="sm" variant="outline" onClick={() => setOpenIds([])}>
            Collapse all
          </Button>
        </div>
      </header>

      <div className="border py-2" style={{ borderRadius: "var(--radius)" }}>
        {renderNodes(tree)}
      </div>
    </main>
  );
}
