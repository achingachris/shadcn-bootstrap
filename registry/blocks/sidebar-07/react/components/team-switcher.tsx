"use client";

import * as React from "react";
import { ChevronsUpDown, Plus } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

export function TeamSwitcher({
  teams,
}: {
  teams: {
    name: string;
    logo: React.ElementType;
    plan: string;
  }[];
}) {
  const [activeTeam, setActiveTeam] = React.useState(teams[0]);

  if (!activeTeam) {
    return null;
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          {/* Below the button on phones, beside the sidebar from md up. */}
          <DropdownMenuTrigger asChild data-bs-placement="bottom-start md:end-start" data-bs-offset="0,4" data-bs-strategy="fixed">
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
                <activeTeam.logo size={16} />
              </span>
              <span className="d-grid flex-grow-1 text-start fs-sm lh-sm" style={{ minWidth: 0 }}>
                <span className="text-truncate fw-medium">{activeTeam.name}</span>
                <span className="text-truncate fs-xs">{activeTeam.plan}</span>
              </span>
              <ChevronsUpDown className="ms-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="rounded-6" style={{ minWidth: "14rem" }}>
            <DropdownMenuLabel className="fs-xs fg-3">Teams</DropdownMenuLabel>
            {teams.map((team, index) => (
              <DropdownMenuItem key={team.name} onClick={() => setActiveTeam(team)} className="gap-3 p-3">
                <span
                  className="d-flex align-items-center justify-content-center rounded-5 border"
                  style={{ width: "1.5rem", height: "1.5rem" }}
                >
                  <team.logo size={14} />
                </span>
                {team.name}
                <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-3 p-3">
              <span
                className="d-flex align-items-center justify-content-center rounded-5 border"
                style={{ width: "1.5rem", height: "1.5rem" }}
              >
                <Plus />
              </span>
              <span className="fw-medium fg-3">Add team</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
