"use client";

import * as React from "react";
import { ChevronDown, Plus } from "lucide-react";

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
          {/* "fixed" lets the menu leave the sidebar's scroll area. */}
          <DropdownMenuTrigger asChild data-bs-placement="bottom-start" data-bs-offset="0,4" data-bs-strategy="fixed">
            <SidebarMenuButton className="w-fit px-2">
              <span
                className="d-flex flex-shrink-0 align-items-center justify-content-center rounded-5"
                style={{
                  width: "1.25rem",
                  height: "1.25rem",
                  color: "var(--sidebar-primary-foreground)",
                  backgroundColor: "var(--sidebar-primary)",
                }}
              >
                <activeTeam.logo size={12} />
              </span>
              <span className="text-truncate fw-medium">{activeTeam.name}</span>
              <ChevronDown className="opacity-50" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="rounded-6" style={{ width: "16rem" }}>
            <DropdownMenuLabel className="fs-xs fg-3">Teams</DropdownMenuLabel>
            {teams.map((team, index) => (
              <DropdownMenuItem key={team.name} onClick={() => setActiveTeam(team)} className="gap-3 p-3">
                <span
                  className="d-flex align-items-center justify-content-center rounded-1 border"
                  style={{ width: "1.5rem", height: "1.5rem" }}
                >
                  <team.logo size={16} className="flex-shrink-0" />
                </span>
                {team.name}
                <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-3 p-3">
              <span
                className="d-flex align-items-center justify-content-center rounded-5 border bg-body"
                style={{ width: "1.5rem", height: "1.5rem" }}
              >
                <Plus size={16} />
              </span>
              <span className="fw-medium fg-3">Add team</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
