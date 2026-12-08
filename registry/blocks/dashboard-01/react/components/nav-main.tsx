"use client";

import { CirclePlus, Mail, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

import styles from "./nav-main.module.css";

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
  }[];
}) {
  return (
    <SidebarGroup>
      <SidebarGroupContent className="d-flex flex-column gap-3">
        <SidebarMenu>
          <SidebarMenuItem className={`d-flex align-items-center gap-3 ${styles.create}`}>
            <SidebarMenuButton tooltip="Quick Create">
              <CirclePlus />
              <span>Quick Create</span>
            </SidebarMenuButton>
            <Button size="icon" variant="outline" className="flex-shrink-0 sidebar-icon-hidden" style={{ width: "2rem", height: "2rem" }}>
              <Mail />
              <span className="visually-hidden">Inbox</span>
            </Button>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton tooltip={item.title}>
                {item.icon && <item.icon />}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
