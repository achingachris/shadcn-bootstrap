<script setup lang="ts">
import AppSidebar from "@/components/AppSidebar.vue";
import SiteHeader from "@/components/SiteHeader.vue";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Col, Row } from "@/components/ui/grid";
</script>

<template>
  <div style="--header-height: 3.5rem">
    <SidebarProvider class="flex-column">
      <SiteHeader />
      <div class="d-flex flex-grow-1">
        <AppSidebar />
        <SidebarInset>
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
      </div>
    </SidebarProvider>
  </div>
</template>
