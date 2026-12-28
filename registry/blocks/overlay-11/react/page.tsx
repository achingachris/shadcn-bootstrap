"use client";

import { useState } from "react";
import { FileText, Folder } from "lucide-react";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

const files = [
  { name: "Q1 forecast.xlsx", kind: "file" as const, meta: "128 KB · Today" },
  { name: "Brand assets", kind: "folder" as const, meta: "12 items · Mon" },
  { name: "Launch checklist.md", kind: "file" as const, meta: "8 KB · Sun" },
];

export default function Page() {
  const [lastAction, setLastAction] = useState("Right-click a row to open actions.");

  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "40rem" }}>
        <p className="fg-3 small mb-2">Files · Shared</p>
        <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
          Workspace drive
        </h1>
        <p className="fg-3 small mb-5">{lastAction}</p>

        <ul className="list-unstyled border-top mb-0">
          {files.map((file) => (
            <li key={file.name}>
              <ContextMenu>
                <ContextMenuTrigger
                  aria-label={file.name}
                  className="d-flex align-items-center gap-3 border-bottom py-3 px-2"
                  style={{ cursor: "context-menu" }}
                >
                  {file.kind === "folder" ? (
                    <Folder size={18} aria-hidden="true" />
                  ) : (
                    <FileText size={18} aria-hidden="true" />
                  )}
                  <div className="flex-grow-1 min-w-0">
                    <p className="mb-0 text-truncate fw-medium">{file.name}</p>
                    <p className="fg-3 small mb-0">{file.meta}</p>
                  </div>
                </ContextMenuTrigger>
                <ContextMenuContent style={{ width: "12rem" }}>
                  <ContextMenuItem onClick={() => setLastAction(`Opened ${file.name}`)}>
                    Open
                    <ContextMenuShortcut>↵</ContextMenuShortcut>
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => setLastAction(`Renamed ${file.name}`)}>Rename</ContextMenuItem>
                  <ContextMenuSub>
                    <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
                    <ContextMenuSubContent>
                      <ContextMenuItem onClick={() => setLastAction(`Moved ${file.name} to Archive`)}>
                        Archive
                      </ContextMenuItem>
                      <ContextMenuItem onClick={() => setLastAction(`Moved ${file.name} to Shared`)}>
                        Shared
                      </ContextMenuItem>
                    </ContextMenuSubContent>
                  </ContextMenuSub>
                  <ContextMenuSeparator />
                  <ContextMenuItem
                    variant="destructive"
                    onClick={() => setLastAction(`Deleted ${file.name}`)}
                  >
                    Delete
                  </ContextMenuItem>
                </ContextMenuContent>
              </ContextMenu>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
