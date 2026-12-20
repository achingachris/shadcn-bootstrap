<script setup lang="ts">
import SidebarLeft from "@/components/SidebarLeft.vue";
import SidebarRight from "@/components/SidebarRight.vue";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
</script>

<template>
  <SidebarProvider>
    <SidebarLeft />
    <SidebarInset>
      <header class="position-sticky top-0 d-flex flex-shrink-0 align-items-center gap-3 bg-body" style="height: 3.5rem">
        <div class="d-flex flex-grow-1 align-items-center gap-3 px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" class="me-3 align-self-center" style="height: 1rem" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage class="text-truncate">Project Management &amp; Task Tracking</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <div class="d-flex flex-grow-1 flex-column gap-5 p-5">
        <div class="mx-auto w-100 bg-1 rounded-7" style="height: 6rem; max-width: 48rem" />
        <div class="mx-auto w-100 bg-1 rounded-7" style="height: 100vh; max-width: 48rem" />
      </div>
    </SidebarInset>
    <SidebarRight />
  </SidebarProvider>
</template>
