<script setup lang="ts">
import { ref } from "vue";
import { RefreshCw, WifiOff } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const cached = [
  ["Q3 Launch Brief", "Synced 4m ago · 2 unsaved edits queued"],
  ["Friday Summary #19", "Synced 18m ago · Read-only"],
  ["API Rate Policy", "Synced 1h ago · Read-only"],
] as const;

const checking = ref(false);
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7">
    <section class="w-100 d-flex flex-column gap-4" style="max-width: 38rem">
      <div class="d-flex align-items-center justify-content-between border-bottom pb-3">
        <span class="d-inline-flex align-items-center gap-2 small fw-medium">
          <WifiOff :size="15" aria-hidden="true" />
          Offline mode
        </span>
        <Badge variant="outline">2 edits queued</Badge>
      </div>

      <div>
        <h1 class="h2 mb-2" style="letter-spacing: -0.04em">You are offline.</h1>
        <p class="fg-3 mb-0">
          Changes you make are saved in this browser and will sync automatically when your connection returns.
        </p>
      </div>

      <div>
        <Button type="button" @click="checking = !checking">
          <RefreshCw :size="14" aria-hidden="true" />
          {{ checking ? "Still offline, check again" : "Retry connection" }}
        </Button>
      </div>

      <div class="border-top pt-4">
        <p class="fg-3 small fw-medium mb-3">Available offline</p>
        <ul class="list-unstyled mb-0">
          <li
            v-for="[title, meta] in cached"
            :key="title"
            class="border-top py-3 d-flex flex-wrap justify-content-between gap-2 small"
          >
            <span class="fw-medium">{{ title }}</span>
            <span class="fg-3">{{ meta }}</span>
          </li>
        </ul>
      </div>
    </section>
  </main>
</template>
