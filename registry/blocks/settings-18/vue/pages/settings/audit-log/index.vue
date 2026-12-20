<script setup lang="ts">
import { computed, ref } from "vue";
import { Search } from "@lucide/vue";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const entries = [
  { id: "1", actor: "Amara Osei", action: "member.role_changed", target: "Priya Nair → Editor", time: "Mar 18, 15:12", severity: "info" },
  { id: "2", actor: "Noah Kim", action: "api_key.created", target: "CI pipeline", time: "Mar 18, 11:04", severity: "info" },
  { id: "3", actor: "System", action: "billing.payment_failed", target: "INV-2008", time: "Mar 17, 09:01", severity: "warning" },
  { id: "4", actor: "Amara Osei", action: "sso.updated", target: "Okta SAML", time: "Mar 16, 18:44", severity: "info" },
  { id: "5", actor: "Claire Dubois", action: "export.started", target: "Members CSV", time: "Mar 16, 10:22", severity: "info" },
  { id: "6", actor: "Noah Kim", action: "webhook.delivery_failed", target: "flag.updated", time: "Mar 15, 22:11", severity: "warning" },
  { id: "7", actor: "Amara Osei", action: "member.removed", target: "guest@agency.co", time: "Mar 14, 16:05", severity: "critical" },
];

const query = ref("");
const action = ref("all");
const severity = ref("all");

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return entries.filter((entry) => {
    const matchesQuery =
      !q ||
      entry.actor.toLowerCase().includes(q) ||
      entry.action.toLowerCase().includes(q) ||
      entry.target.toLowerCase().includes(q);
    const matchesAction = action.value === "all" || entry.action.startsWith(action.value);
    const matchesSeverity = severity.value === "all" || entry.severity === severity.value;
    return matchesQuery && matchesAction && matchesSeverity;
  });
});

function badgeVariant(severity: string): BadgeVariant {
  return severity === "critical" ? "destructive" : severity === "warning" ? "secondary" : "outline";
}

function reset() {
  query.value = "";
  action.value = "all";
  severity.value = "all";
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-4" style="max-width: 58rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Audit log</h1>
      <p class="fg-3 mb-0">Actors, actions, and targets across the workspace.</p>
    </header>

    <div class="d-flex flex-wrap align-items-end gap-3">
      <div class="position-relative flex-grow-1" style="min-width: 14rem">
        <Search
          :size="14"
          class="position-absolute top-50 translate-middle-y fg-3"
          style="left: 0.75rem"
          aria-hidden="true"
        />
        <Input
          v-model="query"
          placeholder="Search actor, action, or target"
          aria-label="Search audit log"
          style="padding-inline-start: 2.25rem"
        />
      </div>
      <Select v-model="action">
        <SelectTrigger aria-label="Filter by action" style="width: 11rem">
          <SelectValue placeholder="Action" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All actions</SelectItem>
          <SelectItem value="member">Members</SelectItem>
          <SelectItem value="api_key">API keys</SelectItem>
          <SelectItem value="billing">Billing</SelectItem>
          <SelectItem value="sso">SSO</SelectItem>
          <SelectItem value="export">Exports</SelectItem>
          <SelectItem value="webhook">Webhooks</SelectItem>
        </SelectContent>
      </Select>
      <Select v-model="severity">
        <SelectTrigger aria-label="Filter by severity" style="width: 10rem">
          <SelectValue placeholder="Severity" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All severities</SelectItem>
          <SelectItem value="info">Info</SelectItem>
          <SelectItem value="warning">Warning</SelectItem>
          <SelectItem value="critical">Critical</SelectItem>
        </SelectContent>
      </Select>
      <Button type="button" variant="outline" @click="reset">Reset</Button>
    </div>

    <div class="border" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Actor</TableHead>
            <TableHead>Action</TableHead>
            <TableHead>Target</TableHead>
            <TableHead>Severity</TableHead>
            <TableHead class="text-end">Time</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-if="filtered.length === 0">
            <TableCell :colspan="5" class="text-center fg-3 small py-5">No events match these filters.</TableCell>
          </TableRow>
          <template v-else>
            <TableRow v-for="entry in filtered" :key="entry.id">
              <TableCell class="small fw-medium">{{ entry.actor }}</TableCell>
              <TableCell class="font-monospace small">{{ entry.action }}</TableCell>
              <TableCell class="small">{{ entry.target }}</TableCell>
              <TableCell>
                <Badge :variant="badgeVariant(entry.severity)">{{ entry.severity }}</Badge>
              </TableCell>
              <TableCell class="text-end small fg-3">{{ entry.time }}</TableCell>
            </TableRow>
          </template>
        </TableBody>
      </Table>
    </div>
  </main>
</template>
