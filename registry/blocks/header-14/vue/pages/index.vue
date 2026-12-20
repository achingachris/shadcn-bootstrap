<script setup lang="ts">
import { Download } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

const stats = [
  { label: "Requests", value: "1.2M", delta: "+8.4%" },
  { label: "Active teams", value: "248", delta: "+12" },
  { label: "Uptime", value: "99.98%", delta: "30 days" },
  { label: "Deploys", value: "36", delta: "This week" },
];
</script>

<template>
  <div class="d-flex min-vh-100 flex-column">
    <header class="d-flex flex-column gap-5 border-bottom px-7 py-6">
      <div class="d-flex flex-wrap align-items-start justify-content-between gap-3">
        <div>
          <h1 class="h3 mb-1">Acme Cloud</h1>
          <p class="fg-3 mb-0">Usage for the workspace this month.</p>
        </div>
        <Button variant="outline" class="gap-2">
          <Download />
          Export
        </Button>
      </div>
      <Row :gutter="4">
        <Col v-for="stat in stats" :key="stat.label" :span="6" :lg="3">
          <p class="fg-3 small mb-1">{{ stat.label }}</p>
          <p class="h3 mb-2">{{ stat.value }}</p>
          <Badge variant="outline">{{ stat.delta }}</Badge>
        </Col>
      </Row>
    </header>
    <main class="p-7 flex-grow-1">
      <div class="bg-1 rounded-7 h-100" style="min-height: 12rem" />
    </main>
  </div>
</template>
