"use client";

import { BadgeCheck, Bell, ChevronsUpDown, CreditCard, LogOut, Sparkles } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

export function NavUser({
  user,
}: {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
}) {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          {/* shadcn opens it to the right (align start), where a right-hand sidebar leaves no room, so
              Radix flips it to the left: open it on the start side. */}
          <DropdownMenuTrigger asChild data-bs-placement="start-start" data-bs-offset="0,4" data-bs-strategy="fixed">
            <SidebarMenuButton size="lg">
              <Avatar className="rounded-6">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-6">CN</AvatarFallback>
              </Avatar>
              <span className="d-grid flex-grow-1 text-start fs-sm lh-sm" style={{ minWidth: 0 }}>
                <span className="text-truncate fw-medium">{user.name}</span>
                <span className="text-truncate fs-xs">{user.email}</span>
              </span>
              <ChevronsUpDown className="ms-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="rounded-6" style={{ minWidth: "14rem" }}>
            <DropdownMenuLabel className="p-0 fw-normal">
              <div className="d-flex align-items-center gap-3 px-1 py-2 text-start fs-sm">
                <Avatar className="rounded-6">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="rounded-6">CN</AvatarFallback>
                </Avatar>
                <div className="d-grid flex-grow-1 text-start fs-sm lh-sm" style={{ minWidth: 0 }}>
                  <span className="text-truncate fw-medium">{user.name}</span>
                  <span className="text-truncate fs-xs">{user.email}</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Sparkles />
                Upgrade to Pro
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <BadgeCheck />
                Account
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CreditCard />
                Billing
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Bell />
                Notifications
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
