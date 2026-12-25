<script setup lang="ts">
import AppSidebar from "@/components/AppSidebar.vue";
import NavActions from "@/components/NavActions.vue";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
</script>

<template>
  <SidebarProvider>
    <AppSidebar />
    <SidebarInset>
      <header class="d-flex flex-shrink-0 align-items-center gap-3" style="height: 3.5rem">
        <div class="d-flex flex-grow-1 align-items-center gap-3 px-4" style="min-width: 0">
          <SidebarTrigger />
          <Separator orientation="vertical" class="me-3 align-self-center" style="height: 1rem" />
          <Breadcrumb style="min-width: 0">
            <BreadcrumbList>
              <BreadcrumbItem style="min-width: 0">
                <BreadcrumbPage class="d-block text-truncate">Project Management &amp; Task Tracking</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
        <div class="ms-auto px-4">
          <NavActions />
        </div>
      </header>
      <div class="d-flex flex-grow-1 flex-column gap-5 px-5 py-11">
        <div class="mx-auto w-100 bg-1 rounded-7" style="height: 6rem; max-width: 48rem" />
        <div class="mx-auto w-100 flex-grow-1 bg-1 rounded-7" style="max-width: 48rem" />
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>
