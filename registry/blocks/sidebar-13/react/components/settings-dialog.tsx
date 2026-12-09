"use client";

import * as React from "react";
import {
  Bell,
  Check,
  Globe,
  House,
  Keyboard,
  Link,
  Lock,
  Menu,
  MessageCircle,
  Paintbrush,
  Settings,
  Video,
} from "lucide-react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";

import styles from "./settings-dialog.module.css";

const data = {
  nav: [
    { name: "Notifications", icon: Bell },
    { name: "Navigation", icon: Menu },
    { name: "Home", icon: House },
    { name: "Appearance", icon: Paintbrush },
    { name: "Messages & media", icon: MessageCircle },
    { name: "Language & region", icon: Globe },
    { name: "Accessibility", icon: Keyboard },
    { name: "Mark as read", icon: Check },
    { name: "Audio & video", icon: Video },
    { name: "Connected accounts", icon: Link },
    { name: "Privacy & visibility", icon: Lock },
    { name: "Advanced", icon: Settings },
  ],
};

export function SettingsDialog() {
  const content = React.useRef<HTMLDialogElement>(null);

  // Bootstrap's Dialog plugin opens and closes the dialog, so there is no `open` prop: open it
  // once mounted, as shadcn's `useState(true)` does.
  React.useEffect(() => {
    let canceled = false;
    import("bootstrap").then(({ Dialog: BootstrapDialog }) => {
      if (!canceled && content.current && !content.current.open) {
        void BootstrapDialog.getOrCreateInstance(content.current).show();
      }
    });
    return () => {
      canceled = true;
    };
  }, []);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent ref={content} className={`overflow-hidden p-0 ${styles.settings}`}>
        <DialogTitle className="visually-hidden">Settings</DialogTitle>
        <DialogDescription className="visually-hidden">Customize your settings here.</DialogDescription>
        <SidebarProvider className="align-items-start">
          <Sidebar collapsible="none" className="d-none md:d-flex">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {data.nav.map((item) => (
                      <SidebarMenuItem key={item.name}>
                        <SidebarMenuButton asChild isActive={item.name === "Messages & media"}>
                          <a href="#">
                            <item.icon />
                            <span>{item.name}</span>
                          </a>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main className="d-flex flex-grow-1 flex-column overflow-hidden" style={{ height: "30rem" }}>
            <header className="d-flex flex-shrink-0 align-items-center gap-3" style={{ height: "4rem" }}>
              <div className="d-flex align-items-center gap-3 px-5">
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem className="d-none md:d-block">
                      <BreadcrumbLink href="#">Settings</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="d-none md:d-block" />
                    <BreadcrumbItem>
                      <BreadcrumbPage>Messages & media</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>
            </header>
            <div className="d-flex flex-grow-1 flex-column gap-5 overflow-y-auto p-5 pt-0">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="bg-1 rounded-7" style={{ aspectRatio: "16 / 9", maxWidth: "48rem" }} />
              ))}
            </div>
          </main>
        </SidebarProvider>
      </DialogContent>
    </Dialog>
  );
}
