<script setup lang="ts">
import AppSidebar from "@/components/AppSidebar.vue";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
</script>

<template>
  <SidebarProvider>
    <AppSidebar />
    <SidebarInset>
      <header
        class="position-sticky top-0 d-flex flex-shrink-0 align-items-center gap-3 border-bottom bg-body px-5"
        style="height: 4rem"
      >
        <SidebarTrigger style="margin-inline-start: -0.25rem" />
        <Separator orientation="vertical" class="me-3 align-self-center" style="height: 1rem" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem class="d-none md:d-block">
              <BreadcrumbLink href="#">Build Your Application</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator class="d-none md:d-block" />
            <BreadcrumbItem>
              <BreadcrumbPage>Data Fetching</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>
      <div class="d-flex flex-grow-1 flex-column gap-5 p-5">
        <div v-for="index in 24" :key="index" class="w-100 bg-1 rounded-6" style="height: 3rem" />
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>
