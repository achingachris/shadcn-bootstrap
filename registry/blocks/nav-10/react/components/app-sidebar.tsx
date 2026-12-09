import { Calendar, FolderKanban, House, Inbox, Settings } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

const items = [
  { title: "Home", href: "#", icon: House, active: true },
  { title: "Inbox", href: "#", icon: Inbox },
  { title: "Projects", href: "#", icon: FolderKanban },
  { title: "Calendar", href: "#", icon: Calendar },
  { title: "Settings", href: "#", icon: Settings },
];

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild tooltip="Acme">
              <a href="#">
                <span className="d-flex flex-shrink-0 align-items-center justify-content-center rounded-6" style={{ width: "2rem", height: "2rem", color: "var(--sidebar-primary-foreground)", backgroundColor: "var(--sidebar-primary)" }}>A</span>
                <span className="fw-medium">Acme</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={item.active} tooltip={item.title}>
                    <a href={item.href}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
