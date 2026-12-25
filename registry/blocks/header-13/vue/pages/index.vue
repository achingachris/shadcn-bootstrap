<script setup lang="ts">
import { Plus } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, give BreadcrumbLink as RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <div class="d-flex min-vh-100 flex-column">
    <header class="d-flex flex-column gap-4 border-bottom px-7 py-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Acme</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Projects</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Website redesign</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div class="d-flex flex-wrap align-items-start justify-content-between gap-3">
        <div>
          <h1 class="h3 mb-1">Website redesign</h1>
          <p class="fg-3 mb-0" style="max-width: 36rem">
            The trail sits above the title, so the reader can step back without hunting for it.
          </p>
        </div>
        <Button class="gap-2">
          <Plus />
          New task
        </Button>
      </div>
    </header>
    <main class="p-7 flex-grow-1">
      <div class="bg-1 rounded-7 h-100" style="min-height: 12rem" />
    </main>
  </div>
</template>
