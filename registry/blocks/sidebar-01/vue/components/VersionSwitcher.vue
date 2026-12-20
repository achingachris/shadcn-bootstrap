<script setup lang="ts">
import { ref } from "vue";
import { Check, ChevronsUpDown, GalleryVerticalEnd } from "@lucide/vue";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

const props = defineProps<{ versions: string[]; defaultVersion: string }>();
const selectedVersion = ref(props.defaultVersion);
</script>

<template>
  <SidebarMenu>
    <SidebarMenuItem>
      <DropdownMenu>
        <!-- "fixed" lets the menu leave the sidebar's scroll area. type="button" is given here because
             the trigger passes its own (unset for a component) on to SidebarMenuButton. -->
        <DropdownMenuTrigger
          :as="SidebarMenuButton"
          type="button"
          size="lg"
          data-bs-placement="bottom-start"
          data-bs-strategy="fixed"
        >
          <span
            class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-6"
            style="width: 2rem; height: 2rem; color: var(--sidebar-primary-foreground); background-color: var(--sidebar-primary)"
          >
            <GalleryVerticalEnd :size="16" />
          </span>
          <span class="d-flex flex-column lh-1" style="gap: 0.125rem">
            <span class="fw-medium">Documentation</span>
            <span>v{{ selectedVersion }}</span>
          </span>
          <ChevronsUpDown class="ms-auto" />
        </DropdownMenuTrigger>
        <DropdownMenuContent style="min-width: 14rem">
          <DropdownMenuItem v-for="version in props.versions" :key="version" @click="selectedVersion = version">
            v{{ version }} <Check v-if="version === selectedVersion" class="ms-auto" />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  </SidebarMenu>
</template>
