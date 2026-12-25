<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const panes = [
  { value: "account", label: "Account", body: "Your name, email, and the photo people see next to comments." },
  { value: "security", label: "Security", body: "Password, sessions, and the keys this workspace trusts." },
  { value: "billing", label: "Billing", body: "The plan, the card on file, and last month's invoice." },
  { value: "notifications", label: "Notifications", body: "Which events reach your inbox, and which stay in the app." },
];
</script>

<template>
  <div class="d-flex min-vh-100 flex-column gap-4 p-7">
    <div>
      <h1 class="h3 mb-2">Settings</h1>
      <p class="fg-3 mb-0">The tabs run down the side. The panel sits next to them.</p>
    </div>
    <Tabs default-value="account" orientation="vertical" class="align-items-start gap-6">
      <TabsList variant="line" aria-label="Settings">
        <TabsTrigger v-for="pane in panes" :key="pane.value" :value="pane.value">
          {{ pane.label }}
        </TabsTrigger>
      </TabsList>
      <TabsContent v-for="pane in panes" :key="pane.value" :value="pane.value">
        <h2 class="h5">{{ pane.label }}</h2>
        <p class="mb-0" style="max-width: 28rem">{{ pane.body }}</p>
      </TabsContent>
    </Tabs>
  </div>
</template>
