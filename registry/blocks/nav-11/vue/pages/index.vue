<script setup lang="ts">
import AppSidebar from "@/components/AppSidebar.vue";
import SidebarRight from "@/components/SidebarRight.vue";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
</script>

<template>
  <SidebarProvider>
    <AppSidebar />
    <SidebarInset>
      <header class="d-flex flex-shrink-0 align-items-center gap-3 border-bottom px-4" style="height: 3.5rem">
        <SidebarTrigger />
        <span class="fw-medium">Website redesign</span>
      </header>
      <div class="d-flex flex-grow-1 flex-column gap-3 p-5">
        <h1 class="h4 mb-0">Overview</h1>
        <p class="fg-3 mb-0" style="max-width: 36rem">
          The left sidebar is the product. The right one is this project, and it steps aside below the large breakpoint.
        </p>
        <div class="bg-1 rounded-7 flex-grow-1" style="min-height: 16rem" />
      </div>
    </SidebarInset>
    <SidebarRight />
  </SidebarProvider>
</template>
