<script setup lang="ts">
import { CreditCard, LogOut, Settings, User } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
</script>

<template>
  <div class="d-flex min-vh-100 flex-column">
    <header class="d-flex align-items-center gap-3 border-bottom px-4" style="height: 3.5rem">
      <span class="fw-medium">Acme</span>
      <DropdownMenu class="ms-auto">
        <!-- type="button" because DropdownMenuTrigger only sets it on a <button> it renders itself. -->
        <DropdownMenuTrigger
          :as="Button"
          type="button"
          variant="ghost"
          class="gap-2 px-2"
          data-bs-placement="bottom-end"
          data-bs-offset="0,8"
        >
          <Avatar size="sm">
            <AvatarFallback>AO</AvatarFallback>
          </Avatar>
          <span class="d-none sm:d-inline">Amina Okonkwo</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent style="width: 16rem">
          <DropdownMenuLabel class="fw-normal">
            <span class="d-block fw-medium">Amina Okonkwo</span>
            <span class="d-block fg-3">amina@acme.com</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <User />
            Account
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CreditCard />
            Billing
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings />
            Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <LogOut />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
    <main class="p-7">
      <p class="fg-3 mb-0" style="max-width: 36rem">
        The menu hangs from the avatar. Log out is marked as a destructive action.
      </p>
    </main>
  </div>
</template>
