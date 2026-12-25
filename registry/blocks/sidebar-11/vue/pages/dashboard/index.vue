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
import { Col, Row } from "@/components/ui/grid";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <SidebarProvider>
    <AppSidebar />
    <SidebarInset>
      <header class="d-flex flex-shrink-0 align-items-center gap-3 border-bottom px-5" style="height: 4rem">
        <SidebarTrigger style="margin-inline-start: -0.25rem" />
        <Separator orientation="vertical" class="me-3 align-self-center" style="height: 1rem" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem class="d-none md:d-block">
              <BreadcrumbLink href="#">components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator class="d-none md:d-block" />
            <BreadcrumbItem class="d-none md:d-block">
              <BreadcrumbLink href="#">ui</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator class="d-none md:d-block" />
            <BreadcrumbItem>
              <BreadcrumbPage>button.tsx</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>
      <div class="d-flex flex-grow-1 flex-column gap-5 p-5">
        <Row :cols="{ base: 1, md: 3 }" :gutter="5">
          <Col>
            <div class="bg-1 rounded-7" style="aspect-ratio: 16 / 9" />
          </Col>
          <Col>
            <div class="bg-1 rounded-7" style="aspect-ratio: 16 / 9" />
          </Col>
          <Col>
            <div class="bg-1 rounded-7" style="aspect-ratio: 16 / 9" />
          </Col>
        </Row>
        <div class="flex-grow-1 bg-1 rounded-7" />
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>
