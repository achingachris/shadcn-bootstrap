"use client";

// A client component (shadcn's isn't): asChild can't merge into children passed from a Server
// Component, which arrive as lazy references rather than elements.

import * as React from "react";
import { Check, ChevronRight } from "lucide-react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";

import styles from "./calendars.module.css";

export function Calendars({
  calendars,
}: {
  calendars: {
    name: string;
    items: string[];
  }[];
}) {
  return (
    <>
      {calendars.map((calendar, index) => (
        <React.Fragment key={calendar.name}>
          <SidebarGroup className="py-0">
            <Collapsible defaultOpen={index === 0}>
              <SidebarGroupLabel asChild className={`w-100 fs-sm ${styles.label}`}>
                <CollapsibleTrigger>
                  {calendar.name}{" "}
                  <ChevronRight
                    className="collapsible-icon ms-auto"
                    style={{ "--sb-collapsible-icon-rotate": "90deg" } as React.CSSProperties}
                  />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {calendar.items.map((item, index) => {
                      const active = index < 2;
                      return (
                        <SidebarMenuItem key={item}>
                          <SidebarMenuButton>
                            <span
                              className="d-flex flex-shrink-0 align-items-center justify-content-center rounded-4"
                              style={{
                                width: "1rem",
                                height: "1rem",
                                color: "var(--sidebar-primary-foreground)",
                                border: `1px solid var(${active ? "--sidebar-primary" : "--sidebar-border"})`,
                                backgroundColor: active ? "var(--sidebar-primary)" : undefined,
                              }}
                            >
                              {active && <Check size={12} />}
                            </span>
                            {item}
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </Collapsible>
          </SidebarGroup>
          <SidebarSeparator className="mx-0" />
        </React.Fragment>
      ))}
    </>
  );
}
