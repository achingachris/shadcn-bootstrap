<script setup lang="ts">
import { BadgeCheck, Bell, ChevronsUpDown, CreditCard, LogOut, Sparkles } from "@lucide/vue";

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

// type="button" on a trigger rendered `as` a sidebar part: the trigger only sets a type on a plain <button>.
defineProps<{
  user: {
    name: string;
    email: string;
    avatar: string;
  };
}>();
</script>

<template>
  <SidebarMenu>
    <SidebarMenuItem>
      <DropdownMenu>
        <!-- shadcn opens it to the right (align start), where a right-hand sidebar leaves no room, so
             Radix flips it to the left: open it on the start side. -->
        <DropdownMenuTrigger
          :as="SidebarMenuButton"
          type="button"
          size="lg"
          data-bs-placement="start-start"
          data-bs-offset="0,4"
          data-bs-strategy="fixed"
        >
          <Avatar class="rounded-6">
            <AvatarImage :src="user.avatar" :alt="user.name" />
            <AvatarFallback class="rounded-6">CN</AvatarFallback>
          </Avatar>
          <span class="d-grid flex-grow-1 text-start fs-sm lh-sm" style="min-width: 0">
            <span class="text-truncate fw-medium">{{ user.name }}</span>
            <span class="text-truncate fs-xs">{{ user.email }}</span>
          </span>
          <ChevronsUpDown class="ms-auto" />
        </DropdownMenuTrigger>
        <DropdownMenuContent class="rounded-6" style="min-width: 14rem">
          <DropdownMenuLabel class="p-0 fw-normal">
            <div class="d-flex align-items-center gap-3 px-1 py-2 text-start fs-sm">
              <Avatar class="rounded-6">
                <AvatarImage :src="user.avatar" :alt="user.name" />
                <AvatarFallback class="rounded-6">CN</AvatarFallback>
              </Avatar>
              <div class="d-grid flex-grow-1 text-start fs-sm lh-sm" style="min-width: 0">
                <span class="text-truncate fw-medium">{{ user.name }}</span>
                <span class="text-truncate fs-xs">{{ user.email }}</span>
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
</template>
