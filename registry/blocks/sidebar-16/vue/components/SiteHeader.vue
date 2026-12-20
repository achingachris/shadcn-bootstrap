<script setup lang="ts">
import SearchForm from "@/components/SearchForm.vue";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <header class="position-sticky top-0 d-flex w-100 align-items-center border-bottom bg-body" style="z-index: 50">
    <div class="d-flex w-100 align-items-center gap-3 px-5" style="height: var(--header-height)">
      <!-- shadcn's ghost icon Button calling toggleSidebar(). SidebarTrigger is that button from md
           up and also opens the drawer below md, which toggleSidebar() doesn't. -->
      <SidebarTrigger style="width: 2rem; height: 2rem" />
      <Separator orientation="vertical" class="me-3 align-self-center" style="height: 1rem" />
      <Breadcrumb class="d-none sm:d-block">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Build Your Application</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Data Fetching</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <SearchForm :class="[$style.search, 'sm:ms-auto']" />
    </div>
  </header>
</template>

<style module>
/* shadcn's w-full sm:w-auto on the search form (Bootstrap has no responsive width utilities). */
@layer custom {
  .search {
    width: 100%;

    @media (width >= 576px) {
      width: auto;
    }
  }
}
</style>
