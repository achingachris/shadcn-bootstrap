<script setup lang="ts">
import { Plus } from "@lucide/vue";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const members = [
  { name: "Amara Osei", initials: "AO", role: "Staff Engineer", squad: "Core", load: 85, status: "Online", tasks: 6 },
  { name: "Noah Kim", initials: "NK", role: "Product Designer", squad: "Design Systems", load: 62, status: "Online", tasks: 4 },
  { name: "Priya Nair", initials: "PN", role: "Engineering Lead", squad: "Billing", load: 94, status: "In review", tasks: 8 },
  { name: "Tomasz Kowalski", initials: "TK", role: "SRE", squad: "Infrastructure", load: 48, status: "On call", tasks: 3 },
  { name: "Claire Dubois", initials: "CD", role: "Frontend Engineer", squad: "Design Systems", load: 70, status: "Away", tasks: 5 },
];

function statusVariant(status: string): BadgeVariant {
  return status === "On call" ? "default" : status === "Away" ? "outline" : "secondary";
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 70rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Engineering · 5 active</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Team overview</h1>
      </div>
      <Button size="sm">
        <Plus :size="14" aria-hidden="true" />
        Invite member
      </Button>
    </header>

    <div class="border" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Member</TableHead>
            <TableHead>Squad</TableHead>
            <TableHead>Status</TableHead>
            <TableHead class="text-end">Open tasks</TableHead>
            <TableHead style="min-width: 11rem">Sprint load</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="member in members" :key="member.name">
            <TableCell>
              <div class="d-flex align-items-center gap-3">
                <Avatar>
                  <AvatarFallback>{{ member.initials }}</AvatarFallback>
                </Avatar>
                <div>
                  <span class="fw-medium d-block">{{ member.name }}</span>
                  <span class="fg-3 small">{{ member.role }}</span>
                </div>
              </div>
            </TableCell>
            <TableCell class="fg-3 small">{{ member.squad }}</TableCell>
            <TableCell>
              <Badge :variant="statusVariant(member.status)">{{ member.status }}</Badge>
            </TableCell>
            <TableCell class="text-end font-monospace">{{ member.tasks }}</TableCell>
            <TableCell>
              <div class="d-flex align-items-center gap-2">
                <Progress :value="member.load" :aria-label="`${member.name} sprint load ${member.load}%`" />
                <span class="fg-3 small font-monospace" style="min-width: 2.5rem; text-align: end">{{ member.load }}%</span>
              </div>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  </main>
</template>
