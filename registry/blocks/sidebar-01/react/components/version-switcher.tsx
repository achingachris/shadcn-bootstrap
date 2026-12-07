"use client";

import * as React from "react";
import { Check, ChevronsUpDown, GalleryVerticalEnd } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

export function VersionSwitcher({ versions, defaultVersion }: { versions: string[]; defaultVersion: string }) {
  const [selectedVersion, setSelectedVersion] = React.useState(defaultVersion);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          {/* "fixed" lets the menu leave the sidebar's scroll area. */}
          <DropdownMenuTrigger asChild data-bs-placement="bottom-start" data-bs-strategy="fixed">
            <SidebarMenuButton size="lg">
              <span
                className="d-flex flex-shrink-0 align-items-center justify-content-center rounded-6"
                style={{
                  width: "2rem",
                  height: "2rem",
                  color: "var(--sidebar-primary-foreground)",
                  backgroundColor: "var(--sidebar-primary)",
                }}
              >
                <GalleryVerticalEnd size={16} />
              </span>
              <span className="d-flex flex-column lh-1" style={{ gap: "0.125rem" }}>
                <span className="fw-medium">Documentation</span>
                <span>v{selectedVersion}</span>
              </span>
              <ChevronsUpDown className="ms-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent style={{ minWidth: "14rem" }}>
            {versions.map((version) => (
              <DropdownMenuItem key={version} onClick={() => setSelectedVersion(version)}>
                v{version} {version === selectedVersion && <Check className="ms-auto" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
