import { BookOpen, FolderKanban, LayoutDashboard } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

const groups = [
  {
    title: "Workspace",
    icon: LayoutDashboard,
    href: "#",
    items: [
      { title: "Overview", href: "#" },
      { title: "Members", href: "#" },
      { title: "Billing", href: "#" },
    ],
  },
  {
    title: "Product",
    icon: FolderKanban,
    href: "#",
    items: [
      { title: "Roadmap", href: "#", active: true },
      { title: "Releases", href: "#" },
      { title: "Feedback", href: "#" },
    ],
  },
  {
    title: "Docs",
    icon: BookOpen,
    href: "#",
    items: [
      { title: "Guides", href: "#" },
      { title: "API", href: "#" },
    ],
  },
];

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <span className="d-flex flex-shrink-0 align-items-center justify-content-center rounded-6" style={{ width: "2rem", height: "2rem", color: "var(--sidebar-primary-foreground)", backgroundColor: "var(--sidebar-primary)" }}>A</span>
                <span className="fw-medium">Acme docs</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Browse</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {groups.map((group) => (
                <SidebarMenuItem key={group.title}>
                  <SidebarMenuButton asChild>
                    <a href={group.href}>
                      <group.icon />
                      <span>{group.title}</span>
                    </a>
                  </SidebarMenuButton>
                  <SidebarMenuSub>
                    {group.items.map((item) => (
                      <SidebarMenuSubItem key={item.title}>
                        <SidebarMenuSubButton href={item.href} isActive={item.active}>
                          <span>{item.title}</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
