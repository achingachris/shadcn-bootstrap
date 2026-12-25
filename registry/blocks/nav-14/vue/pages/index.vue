<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const panes = [
  { value: "overview", label: "Overview", body: "A quiet summary of the project: status, owner, and the next milestone." },
  { value: "activity", label: "Activity", body: "Amina commented on the homepage. Jordan moved the launch to Thursday." },
  { value: "settings", label: "Settings", body: "Who can edit, and whether the project is visible to the workspace." },
];
</script>

<template>
  <div class="d-flex min-vh-100 flex-column gap-4 p-7">
    <div>
      <h1 class="h3 mb-2">Website redesign</h1>
      <p class="fg-3 mb-0">The active tab carries an underline. Arrow keys move between the tabs.</p>
    </div>
    <Tabs default-value="overview">
      <TabsList variant="line" aria-label="Project">
        <TabsTrigger v-for="pane in panes" :key="pane.value" :value="pane.value">
          {{ pane.label }}
        </TabsTrigger>
      </TabsList>
      <TabsContent v-for="pane in panes" :key="pane.value" :value="pane.value" class="pt-4">
        <p class="mb-0" style="max-width: 36rem">{{ pane.body }}</p>
      </TabsContent>
    </Tabs>
  </div>
</template>
