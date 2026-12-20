<script setup lang="ts">
import { ref } from "vue";
import { ShieldCheck, Smartphone } from "@lucide/vue";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const sessions = [
  { id: "1", device: "MacBook Pro · Chrome", location: "Mombasa, KE", lastActive: "Now", current: true },
  { id: "2", device: "iPhone 16 · Safari", location: "Nairobi, KE", lastActive: "2 hours ago", current: false },
  { id: "3", device: "Windows · Edge", location: "London, GB", lastActive: "Mar 12, 2026", current: false },
];

const twoFactor = ref(true);
const rows = ref(sessions);
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 48rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Security</h1>
      <p class="fg-3 mb-0">Two-factor authentication, active sessions, and trusted devices.</p>
    </header>

    <section class="d-flex flex-column gap-3">
      <div class="d-flex align-items-start justify-content-between gap-3">
        <div class="d-flex gap-3">
          <ShieldCheck :size="20" class="fg-3 mt-1 flex-shrink-0" aria-hidden="true" />
          <div>
            <p id="twofa-label" class="fw-medium mb-1">Two-factor authentication</p>
            <p class="fg-3 small mb-0">Require an authenticator code when signing in from a new device.</p>
          </div>
        </div>
        <Switch v-model="twoFactor" aria-labelledby="twofa-label" />
      </div>
      <Alert v-if="twoFactor">
        <AlertTitle>Authenticator app connected</AlertTitle>
        <AlertDescription>Last verified on Mar 2, 2026. Recovery codes: 6 remaining.</AlertDescription>
      </Alert>
      <div v-else class="d-flex flex-wrap gap-2">
        <Button type="button" size="sm">Set up authenticator</Button>
        <Button type="button" size="sm" variant="outline">Use SMS instead</Button>
      </div>
    </section>

    <section class="d-flex flex-column gap-3">
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <h2 class="h4 mb-1">Sessions and devices</h2>
          <p class="fg-3 small mb-0">Sign out of anything you do not recognize.</p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          @click="rows = rows.filter((s) => s.current)"
        >
          Sign out other sessions
        </Button>
      </div>
      <div class="border" style="border-radius: var(--radius)">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Device</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Last active</TableHead>
              <TableHead class="text-end"> </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="session in rows" :key="session.id">
              <TableCell>
                <div class="d-flex align-items-center gap-2">
                  <Smartphone :size="14" class="fg-3 flex-shrink-0" aria-hidden="true" />
                  <span class="small fw-medium">{{ session.device }}</span>
                  <Badge v-if="session.current" variant="secondary">This device</Badge>
                </div>
              </TableCell>
              <TableCell class="small fg-3">{{ session.location }}</TableCell>
              <TableCell class="small">{{ session.lastActive }}</TableCell>
              <TableCell class="text-end">
                <Button
                  v-if="!session.current"
                  type="button"
                  variant="ghost"
                  size="sm"
                  @click="rows = rows.filter((s) => s.id !== session.id)"
                >
                  Sign out
                </Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </section>
  </main>
</template>
