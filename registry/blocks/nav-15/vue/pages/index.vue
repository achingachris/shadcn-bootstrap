<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const panes = [
  { value: "day", label: "Day", body: "Three meetings, and a clear afternoon to write." },
  { value: "week", label: "Week", body: "The launch review is Thursday. Everything else can move." },
  { value: "month", label: "Month", body: "Two releases shipped. One is still in review." },
];
</script>

<template>
  <div class="d-flex min-vh-100 flex-column gap-4 p-7">
    <div>
      <h1 class="h3 mb-2">Calendar</h1>
      <p class="fg-3 mb-0">Pills sit in a shared track. The selected one is filled.</p>
    </div>
    <Tabs default-value="week">
      <TabsList aria-label="Range">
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
