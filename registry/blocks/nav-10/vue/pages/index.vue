<script setup lang="ts">
import AppSidebar from "@/components/AppSidebar.vue";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
</script>

<template>
  <SidebarProvider :default-open="false">
    <AppSidebar />
    <SidebarInset>
      <header class="d-flex flex-shrink-0 align-items-center gap-3 border-bottom px-4" style="height: 3.5rem">
        <SidebarTrigger />
        <span class="fw-medium">Inbox</span>
      </header>
      <div class="d-flex flex-grow-1 flex-column gap-3 p-5">
        <p class="fg-3 mb-0" style="max-width: 36rem">
          The rail shows icons. The trigger expands it to labels, and each icon has a tooltip while it is collapsed.
        </p>
        <div class="bg-1 rounded-7 flex-grow-1" style="min-height: 16rem" />
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>
