<script setup lang="ts">
import { computed, ref } from "vue";
import { ArrowUpRight } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Chip } from "@/components/ui/chip";
import { Col, Row } from "@/components/ui/grid";

const templates = [
  { id: "t1", name: "Checkout Flow", category: "Commerce", status: "Stable", installs: "4.2k", note: "Multi-step cart, address, and invoice receipts." },
  { id: "t2", name: "Incident Runbook", category: "Ops", status: "Stable", installs: "2.9k", note: "Escalation tiers, on-call notes, and timeline." },
  { id: "t3", name: "Customer Portal", category: "SaaS", status: "Beta", installs: "1.8k", note: "Self-serve seats, API keys, and billing usage." },
  { id: "t4", name: "Design Spec", category: "Docs", status: "Stable", installs: "3.5k", note: "Token tables, live previews, and sign-off." },
  { id: "t5", name: "Webhook Inspector", category: "Ops", status: "Stable", installs: "2.1k", note: "Retry queue, signature check, and payloads." },
  { id: "t6", name: "Enterprise Onboarding", category: "SaaS", status: "Beta", installs: "1.4k", note: "SSO setup, domain check, and team import." },
];

const categories = ["All", "SaaS", "Ops", "Commerce", "Docs"];
const category = ref("All");
const visible = computed(() => (category.value === "All" ? templates : templates.filter((t) => t.category === category.value)));

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 72rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Templates</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Card grid</h1>
      </div>
      <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter templates">
        <!-- Controlled, as in React: clicking the selected chip keeps it selected. -->
        <Chip
          v-for="cat in categories"
          :key="cat"
          variant="outline"
          :pressed="category === cat"
          @update:pressed="category = cat"
        >
          {{ cat }}
        </Chip>
      </div>
    </header>

    <Row class="g-4">
      <Col v-for="item in visible" :key="item.id" :sm="6" :lg="4">
        <article class="border p-4 h-100 d-flex flex-column justify-content-between gap-4" style="border-radius: var(--radius)">
          <div>
            <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
              <Badge variant="outline">{{ item.category }}</Badge>
              <Badge :variant="item.status === 'Stable' ? 'secondary' : 'default'">{{ item.status }}</Badge>
            </div>
            <h2 class="h5 mb-2">{{ item.name }}</h2>
            <p class="fg-3 small mb-0">{{ item.note }}</p>
          </div>
          <div class="d-flex align-items-center justify-content-between border-top pt-3 small">
            <span class="fg-3 font-monospace">{{ item.installs }} installs</span>
            <a href="#" class="fw-medium text-decoration-none fg-body d-inline-flex align-items-center gap-1">
              Open
              <ArrowUpRight :size="14" aria-hidden="true" />
            </a>
          </div>
        </article>
      </Col>
    </Row>
  </main>
</template>
