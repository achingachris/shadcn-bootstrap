<script setup lang="ts">
import AppSidebar from "@/components/AppSidebar.vue";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb";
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
            <BreadcrumbItem>
              <BreadcrumbPage>October 2024</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>
      <div class="d-flex flex-grow-1 flex-column gap-5 p-5">
        <div :class="['d-grid gap-5', $style.grid]">
          <div v-for="i in 20" :key="i" class="bg-1 rounded-7" style="aspect-ratio: 1 / 1" />
        </div>
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>

<style module>
/* shadcn's md:grid-cols-5: Bootstrap has no five-column grid utility. */
@layer custom {
  @media (width >= 768px) {
    .grid {
      grid-template-columns: repeat(5, 1fr);
    }
  }
}
</style>
