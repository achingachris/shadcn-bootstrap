import * as React from "react";
import { Search } from "lucide-react";

import { Label } from "@/components/ui/label";
import { SidebarGroup, SidebarGroupContent, SidebarInput } from "@/components/ui/sidebar";

export function SearchForm({ ...props }: React.ComponentProps<"form">) {
  return (
    <form {...props}>
      <SidebarGroup className="py-0">
        <SidebarGroupContent className="position-relative">
          <Label htmlFor="search" className="visually-hidden">
            Search
          </Label>
          <SidebarInput id="search" placeholder="Search the docs..." className="ps-9" />
          <Search
            size={16}
            className="pe-none position-absolute top-50 translate-middle-y opacity-50 user-select-none"
            style={{ insetInlineStart: "0.5rem" }}
          />
        </SidebarGroupContent>
      </SidebarGroup>
    </form>
  );
}
