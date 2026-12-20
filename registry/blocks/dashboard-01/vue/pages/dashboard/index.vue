<script setup lang="ts">
import AppSidebar from "@/components/AppSidebar.vue";
import ChartAreaInteractive from "@/components/ChartAreaInteractive.vue";
import DataTable from "@/components/DataTable.vue";
import SectionCards from "@/components/SectionCards.vue";
import SiteHeader from "@/components/SiteHeader.vue";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import data from "@/data/dashboard";
</script>

<template>
  <SidebarProvider :style="{ '--sb-sidebar-width': '18rem', '--header-height': '3rem' }">
    <AppSidebar variant="inset" />
    <SidebarInset>
      <SiteHeader />
      <div class="d-flex flex-grow-1 flex-column">
        <!-- The cards, chart and table lay out by this column's width (a container named
             "main"), not the window's, so they also fit beside the sidebar. -->
        <div :class="['d-flex flex-grow-1 flex-column gap-3', $style.main]">
          <div class="d-flex flex-column gap-5 py-5 md:gap-7 md:py-7">
            <SectionCards />
            <div class="px-5 lg:px-7">
              <ChartAreaInteractive />
            </div>
            <DataTable :data="data" />
          </div>
        </div>
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>

<style module>
/* shadcn's @container/main: the cards, chart and table query this column's width. */
@layer custom {
  .main {
    container: main / inline-size;
  }
}
</style>
