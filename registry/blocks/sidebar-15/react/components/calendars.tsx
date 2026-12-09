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
import { cn } from "@/lib/utils";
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
          <SidebarGroup key={calendar.name} className="py-0">
            <Collapsible defaultOpen={index === 0}>
              <SidebarGroupLabel asChild className={cn(styles.label, "w-100 fs-sm")}>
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
                    {calendar.items.map((item, index) => (
                      <SidebarMenuItem key={item}>
                        <SidebarMenuButton>
                          <span
                            data-active={index < 2}
                            className="d-flex flex-shrink-0 align-items-center justify-content-center rounded-1 border"
                            style={{
                              width: "1rem",
                              height: "1rem",
                              color: "var(--sidebar-primary-foreground)",
                              borderColor: index < 2 ? "var(--sidebar-primary)" : "var(--sidebar-border)",
                              backgroundColor: index < 2 ? "var(--sidebar-primary)" : undefined,
                            }}
                          >
                            {index < 2 && <Check size={12} />}
                          </span>
                          {item}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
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
