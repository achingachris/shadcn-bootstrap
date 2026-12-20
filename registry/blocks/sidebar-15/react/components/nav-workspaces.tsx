import * as React from "react";
import { ChevronRight, Ellipsis, Plus } from "lucide-react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
// The Collapsible sits inside the menu item (a <div> can't be a child of the menu's <ul>), so it
// holds only the chevron that opens it and the pages; the plus action stays a direct child of the item.
export function NavWorkspaces({
  workspaces,
}: {
  workspaces: {
    name: string;
    emoji: React.ReactNode;
    pages: {
      name: string;
      emoji: React.ReactNode;
    }[];
  }[];
}) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Workspaces</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {workspaces.map((workspace) => (
            <SidebarMenuItem key={workspace.name}>
              <SidebarMenuButton asChild>
                <a href="#">
                  <span>{workspace.emoji}</span>
                  <span>{workspace.name}</span>
                </a>
              </SidebarMenuButton>
              <SidebarMenuAction showOnHover>
                <Plus />
                <span className="visually-hidden">Add page</span>
              </SidebarMenuAction>
              <Collapsible>
                <CollapsibleTrigger asChild>
                  <SidebarMenuAction
                    style={{
                      insetInlineStart: "0.5rem",
                      color: "var(--sidebar-accent-foreground)",
                      backgroundColor: "var(--sidebar-accent)",
                    }}
                    showOnHover
                  >
                    <ChevronRight
                      className="collapsible-icon"
                      style={{ "--sb-collapsible-icon-rotate": "90deg" } as React.CSSProperties}
                    />
                    <span className="visually-hidden">Toggle</span>
                  </SidebarMenuAction>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {workspace.pages.map((page) => (
                      <SidebarMenuSubItem key={page.name}>
                        <SidebarMenuSubButton href="#">
                          <span>{page.emoji}</span>
                          <span>{page.name}</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
            </SidebarMenuItem>
          ))}
          <SidebarMenuItem>
            <SidebarMenuButton className="fg-3">
              <Ellipsis />
              <span>More</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
