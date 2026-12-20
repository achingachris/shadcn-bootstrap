<script setup lang="ts">
import { Plus } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const panes = [
  { value: "overview", label: "Overview", body: "Launch is Thursday. The homepage and the pricing page are the two pages still open." },
  { value: "activity", label: "Activity", body: "Amina commented on the hero. Jordan moved the review to this afternoon." },
  { value: "files", label: "Files", body: "Three files: the brief, the type ramp, and the exported frames." },
];
</script>

<template>
  <div class="d-flex min-vh-100 flex-column px-7 py-6 gap-4">
    <header class="d-flex flex-column gap-4">
      <div class="d-flex flex-wrap align-items-start justify-content-between gap-3">
        <div>
          <h1 class="h3 mb-1">Website redesign</h1>
          <p class="fg-3 mb-0">Tabs sit in the header, under the title, and the page below follows the one you pick.</p>
        </div>
        <Button class="gap-2">
          <Plus />
          New task
        </Button>
      </div>
      <Tabs default-value="overview">
        <TabsList variant="line" aria-label="Project">
          <TabsTrigger v-for="pane in panes" :key="pane.value" :value="pane.value">
            {{ pane.label }}
          </TabsTrigger>
        </TabsList>
        <TabsContent v-for="pane in panes" :key="pane.value" :value="pane.value" class="pt-4">
          <p class="mb-0" style="max-width: 36rem">
            {{ pane.body }}
          </p>
        </TabsContent>
      </Tabs>
    </header>
  </div>
</template>
