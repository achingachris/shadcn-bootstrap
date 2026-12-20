<script setup lang="ts">
import { computed, ref } from "vue";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Chip } from "@/components/ui/chip";

type Kind = "All" | "Deploy" | "Billing" | "Access";

const events: { id: string; actor: string; initials: string; kind: Exclude<Kind, "All">; action: string; target: string; time: string }[] = [
  { id: "1", actor: "Amara Osei", initials: "AO", kind: "Deploy", action: "promoted release", target: "v2.18.0 to eu-west", time: "3m ago" },
  { id: "2", actor: "Noah Kim", initials: "NK", kind: "Access", action: "rotated signing key", target: "prod-webhook-key", time: "21m ago" },
  { id: "3", actor: "Priya Nair", initials: "PN", kind: "Billing", action: "updated seat cap", target: "Enterprise plan (120 seats)", time: "1h ago" },
  { id: "4", actor: "Tomasz Kowalski", initials: "TK", kind: "Deploy", action: "rolled back migration", target: "0042_drop_legacy_tokens", time: "2h ago" },
  { id: "5", actor: "Claire Dubois", initials: "CD", kind: "Access", action: "approved SCIM sync", target: "Okta Production", time: "4h ago" },
  { id: "6", actor: "Dev Patel", initials: "DP", kind: "Billing", action: "downloaded invoice", target: "INV-2026-0419", time: "Yesterday" },
];

const kinds: Kind[] = ["All", "Deploy", "Billing", "Access"];
const filter = ref<Kind>("All");
const visible = computed(() => (filter.value === "All" ? events : events.filter((e) => e.kind === filter.value)));
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 56rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4 mb-4">
      <div>
        <p class="fg-3 small mb-1">Workspace stream</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Recent activity</h1>
      </div>
      <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filter activity">
        <!-- Controlled, as in React: clicking the selected chip keeps it selected. -->
        <Chip
          v-for="kind in kinds"
          :key="kind"
          variant="outline"
          :pressed="filter === kind"
          @update:pressed="filter = kind"
        >
          {{ kind }}
        </Chip>
      </div>
    </header>

    <ol class="list-unstyled mb-0">
      <li
        v-for="event in visible"
        :key="event.id"
        class="border-bottom py-3 d-flex flex-wrap align-items-center justify-content-between gap-3"
      >
        <div class="d-flex align-items-center gap-3">
          <Avatar>
            <AvatarFallback>{{ event.initials }}</AvatarFallback>
          </Avatar>
          <!-- One line, so the spaces between the spans stay. -->
          <div class="small"><span class="fw-medium">{{ event.actor }}</span> <span class="fg-3">{{ event.action }}</span> <span class="fw-medium font-monospace">{{ event.target }}</span></div>
        </div>
        <div class="d-flex align-items-center gap-3">
          <Badge variant="outline">{{ event.kind }}</Badge>
          <span class="fg-3 small" style="min-width: 4.5rem; text-align: end">{{ event.time }}</span>
        </div>
      </li>
    </ol>
  </main>
</template>
