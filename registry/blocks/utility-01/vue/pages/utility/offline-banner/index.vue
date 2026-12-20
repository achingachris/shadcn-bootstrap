<script setup lang="ts">
import { ref, watch } from "vue";
import { Wifi, WifiOff } from "@lucide/vue";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

type NetState = "offline" | "reconnecting" | "online";

const state = ref<NetState>("offline");

watch(state, (value, _previous, onCleanup) => {
  if (value !== "reconnecting") return;
  const timer = window.setTimeout(() => (state.value = "online"), 1200);
  onCleanup(() => window.clearTimeout(timer));
});
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-4" style="max-width: 42rem">
    <header>
      <p class="fg-3 small mb-1">Connectivity</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Offline banner</h1>
      <p class="fg-3 mb-0">Surface lost connectivity, then confirm when the session returns.</p>
    </header>

    <Alert v-if="state === 'offline'" variant="destructive">
      <AlertTitle class="d-flex align-items-center gap-2">
        <WifiOff :size="16" aria-hidden="true" />
        You are offline
      </AlertTitle>
      <AlertDescription>
        Changes stay on this device until a connection returns. Cached pages remain readable.
      </AlertDescription>
    </Alert>

    <Alert v-if="state === 'reconnecting'">
      <AlertTitle class="d-flex align-items-center gap-2">
        <Wifi :size="16" aria-hidden="true" />
        Reconnecting
      </AlertTitle>
      <AlertDescription>Checking the network and syncing queued edits.</AlertDescription>
    </Alert>

    <Alert v-if="state === 'online'">
      <AlertTitle class="d-flex align-items-center gap-2">
        <Wifi :size="16" aria-hidden="true" />
        Back online
      </AlertTitle>
      <AlertDescription>Connection restored. Queued changes finished syncing.</AlertDescription>
    </Alert>

    <div class="border-top pt-4 d-flex flex-wrap gap-2">
      <Button type="button" variant="outline" @click="state = 'offline'">Simulate offline</Button>
      <Button
        type="button"
        :disabled="state === 'reconnecting' || state === 'online'"
        @click="state = 'reconnecting'"
      >
        Reconnect
      </Button>
      <Button type="button" variant="ghost" @click="state = 'offline'">Reset</Button>
    </div>

    <section class="border rounded-4 p-4">
      <h2 class="h5 mb-2">Draft brief</h2>
      <p class="fg-3 small mb-0">
        Local content stays available while offline so the page does not feel empty.
      </p>
    </section>
  </main>
</template>
