<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Channel = "email" | "push" | "slack";

const events = [
  { id: "mentions", label: "Mentions", description: "Someone @mentions you in a comment" },
  { id: "approvals", label: "Approvals", description: "A brief needs your review" },
  { id: "billing", label: "Billing", description: "Invoices, failed payments, plan changes" },
  { id: "security", label: "Security", description: "New device sign-ins and API key use" },
  { id: "digest", label: "Weekly digest", description: "Friday summary of workspace activity" },
] as const;

const channels: { key: Channel; label: string }[] = [
  { key: "email", label: "Email" },
  { key: "push", label: "Push" },
  { key: "slack", label: "Slack" },
];

const initial: Record<string, Record<Channel, boolean>> = {
  mentions: { email: true, push: true, slack: true },
  approvals: { email: true, push: true, slack: false },
  billing: { email: true, push: false, slack: false },
  security: { email: true, push: true, slack: true },
  digest: { email: true, push: false, slack: false },
};

const matrix = ref(initial);
const saved = ref(false);

function toggle(eventId: string, channel: Channel, next: boolean) {
  matrix.value = {
    ...matrix.value,
    [eventId]: { ...matrix.value[eventId], [channel]: next },
  };
  saved.value = false;
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 52rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Notifications</h1>
      <p class="fg-3 mb-0">Choose which events reach you on email, push, and Slack.</p>
    </header>

    <div class="border overflow-auto" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead style="min-width: 14rem">Event</TableHead>
            <TableHead v-for="channel in channels" :key="channel.key" class="text-center" style="width: 6.5rem">
              {{ channel.label }}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="event in events" :key="event.id">
            <TableCell>
              <p class="fw-medium small mb-0">{{ event.label }}</p>
              <p class="fg-3 small mb-0">{{ event.description }}</p>
            </TableCell>
            <TableCell v-for="channel in channels" :key="channel.key" class="text-center">
              <Switch
                :model-value="matrix[event.id][channel.key]"
                :aria-label="`${event.label} via ${channel.label}`"
                @update:model-value="(next) => toggle(event.id, channel.key, !!next)"
              />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <div class="d-flex align-items-center gap-3">
      <Button type="button" @click="saved = true">Save preferences</Button>
      <span v-if="saved" role="status" class="fg-3 small">Preferences saved.</span>
    </div>
  </main>
</template>
