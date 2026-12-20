"use client";

import * as React from "react";
import {
  ArrowDown,
  ArrowUp,
  Bell,
  ChartLine,
  Copy,
  CornerUpLeft,
  CornerUpRight,
  Ellipsis,
  FileText,
  GalleryVerticalEnd,
  Link,
  Settings2,
  Star,
  Trash,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import styles from "./nav-actions.module.css";

const data = [
  [
    { label: "Customize Page", icon: Settings2 },
    { label: "Turn into wiki", icon: FileText },
  ],
  [
    { label: "Copy Link", icon: Link },
    { label: "Duplicate", icon: Copy },
    { label: "Move to", icon: CornerUpRight },
    { label: "Move to Trash", icon: Trash },
  ],
  [
    { label: "Undo", icon: CornerUpLeft },
    { label: "View analytics", icon: ChartLine },
    { label: "Version History", icon: GalleryVerticalEnd },
    { label: "Show delete pages", icon: Trash },
    { label: "Notifications", icon: Bell },
  ],
  [
    { label: "Import", icon: ArrowUp },
    { label: "Export", icon: ArrowDown },
  ],
];

// shadcn's h-7 w-7 icon buttons.
const iconButton = { "--bs-btn-min-height": "1.75rem", height: "1.75rem" } as React.CSSProperties;

export function NavActions() {
  const [isOpen, setIsOpen] = React.useState(false);
  const content = React.useRef<HTMLDivElement>(null);

  // Our Popover is a native popover with no `open` prop: open it once mounted, as shadcn does,
  // and follow its toggle event to highlight the trigger while it's open.
  React.useEffect(() => {
    const popover = content.current;
    if (popover && !popover.matches(":popover-open")) popover.showPopover();
  }, []);

  return (
    <div className="d-flex align-items-center gap-3 fs-sm">
      <div className="d-none fw-medium fg-3 md:d-inline-block">Edit Oct 08</div>
      <Button variant="ghost" size="icon" style={iconButton}>
        <Star />
        <span className="visually-hidden">Add to favorites</span>
      </Button>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            style={isOpen ? { ...iconButton, backgroundColor: "var(--accent)" } : iconButton}
          >
            <Ellipsis />
            <span className="visually-hidden">More actions</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent
          ref={content}
          align="end"
          className="overflow-hidden rounded-6 p-0"
          style={{ width: "14rem" }}
          onToggle={(event) => setIsOpen(event.newState === "open")}
        >
          <Sidebar collapsible="none" className={styles.inPopover}>
            <SidebarContent>
              {data.map((group, index) => (
                <SidebarGroup key={index} className={styles.group}>
                  <SidebarGroupContent className="gap-0">
                    <SidebarMenu>
                      {group.map((item, index) => (
                        <SidebarMenuItem key={index}>
                          <SidebarMenuButton>
                            <item.icon /> <span>{item.label}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              ))}
            </SidebarContent>
          </Sidebar>
        </PopoverContent>
      </Popover>
    </div>
  );
}
