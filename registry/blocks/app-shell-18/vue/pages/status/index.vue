<script setup lang="ts">
import { CheckCircle2, CircleAlert } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";

const services = [
  { name: "Web Application", region: "Global", uptime: "99.99%", status: "Operational", bars: 30, issueIndex: -1 },
  { name: "REST & GraphQL API", region: "Global", uptime: "99.98%", status: "Operational", bars: 30, issueIndex: -1 },
  { name: "Webhook Delivery", region: "eu-west", uptime: "99.41%", status: "Degraded", bars: 30, issueIndex: 27 },
  { name: "SSO & Directory Sync", region: "Global", uptime: "100.00%", status: "Operational", bars: 30, issueIndex: -1 },
];

const incidents = [
  { date: "May 2, 2026", title: "Elevated webhook retries in eu-west", status: "Monitoring", note: "Added worker capacity in Frankfurt. Delivery p99 is returning below 400ms." },
  { date: "Apr 19, 2026", title: "Scheduled storage maintenance", status: "Resolved", note: "Completed within the 20-minute window with zero data loss." },
];

function barStyle(index: number, issueIndex: number) {
  return {
    flex: 1,
    height: "1.25rem",
    borderRadius: "2px",
    background: index === issueIndex ? "var(--destructive)" : "color-mix(in oklch, var(--foreground) 22%, transparent)",
  };
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 56rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4 mb-5">
      <div>
        <p class="fg-3 small mb-1">Acme Status</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Partial degradation in eu-west</h1>
      </div>
      <span class="fg-3 small" style="font-variant-numeric: tabular-nums">Updated 12:40 UTC</span>
    </header>

    <section class="mb-6" aria-label="Service components">
      <ul class="list-unstyled mb-0">
        <li v-for="service in services" :key="service.name" class="border-bottom py-4 d-flex flex-column gap-2">
          <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div class="d-flex align-items-center gap-2">
              <CircleAlert v-if="service.status !== 'Operational'" :size="16" aria-hidden="true" />
              <CheckCircle2 v-else :size="16" aria-hidden="true" />
              <span class="fw-medium">{{ service.name }}</span>
              <span class="fg-3 small">{{ service.region }}</span>
            </div>
            <div class="d-flex align-items-center gap-3">
              <span class="fg-3 small font-monospace">{{ service.uptime }}</span>
              <Badge :variant="service.status !== 'Operational' ? 'destructive' : 'outline'">{{ service.status }}</Badge>
            </div>
          </div>
          <div class="d-flex gap-1" role="img" :aria-label="`${service.name}: ${service.uptime} uptime over 30 days`">
            <span v-for="i in service.bars" :key="i" :style="barStyle(i - 1, service.issueIndex)" />
          </div>
        </li>
      </ul>
    </section>

    <section aria-label="Recent incidents">
      <h2 class="h4 mb-3">Recent incidents</h2>
      <div class="d-flex flex-column gap-4">
        <article v-for="incident in incidents" :key="incident.title" class="border-top pt-3">
          <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
            <span class="fg-3 small">{{ incident.date }}</span>
            <Badge variant="outline">{{ incident.status }}</Badge>
          </div>
          <h3 class="h6 mb-1">{{ incident.title }}</h3>
          <p class="fg-3 small mb-0">{{ incident.note }}</p>
        </article>
      </div>
    </section>
  </main>
</template>
