<script setup lang="ts">
import { Plus, Share } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
</script>

<template>
  <div class="d-flex min-vh-100 flex-column">
    <header class="d-flex flex-wrap align-items-start justify-content-between gap-3 border-bottom px-7 py-6">
      <div class="d-flex flex-column gap-2">
        <div class="d-flex align-items-center gap-2">
          <h1 class="h3 mb-0">Website redesign</h1>
          <Badge variant="secondary">In progress</Badge>
        </div>
        <p class="fg-3 mb-0" style="max-width: 36rem">
          The title and the actions share one row. The description stays under the title, not under the buttons.
        </p>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <Button variant="outline" class="gap-2">
          <Share />
          Share
        </Button>
        <Button class="gap-2">
          <Plus />
          New task
        </Button>
      </div>
    </header>
    <main class="d-flex flex-column gap-3 p-7 flex-grow-1">
      <div class="bg-1 rounded-7 flex-grow-1" style="min-height: 12rem" />
    </main>
  </div>
</template>
