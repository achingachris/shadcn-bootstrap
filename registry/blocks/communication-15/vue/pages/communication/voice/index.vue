<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { Mic, MicOff, Phone, PhoneOff } from "@lucide/vue";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

type Phase = "incoming" | "active" | "ended";

const phase = ref<Phase>("incoming");
const muted = ref(false);
const seconds = ref(0);

// The call clock ticks only while the call is active; the watcher's cleanup stops it.
watch(
  phase,
  (value, _old, onCleanup) => {
    if (value !== "active") return;
    const id = window.setInterval(() => seconds.value++, 1000);
    onCleanup(() => window.clearInterval(id));
  },
  { immediate: true },
);

const clock = computed(
  () => `${String(Math.floor(seconds.value / 60)).padStart(2, "0")}:${String(seconds.value % 60).padStart(2, "0")}`,
);

function accept() {
  phase.value = "active";
  seconds.value = 0;
}

function reset() {
  phase.value = "incoming";
  seconds.value = 0;
  muted.value = false;
}
</script>

<template>
  <main
    class="p-4 md:p-7 mx-auto d-flex flex-column align-items-center justify-content-center gap-4 text-center"
    style="max-width: 24rem; min-height: 28rem"
  >
    <Avatar style="width: 5rem; height: 5rem">
      <AvatarFallback style="font-size: 1.5rem">ML</AvatarFallback>
    </Avatar>
    <div>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Mei Lin</h1>
      <p class="fg-3 mb-0">
        <template v-if="phase === 'incoming'">Incoming voice call</template>
        <template v-if="phase === 'active'">{{ clock }}</template>
        <template v-if="phase === 'ended'">Call ended</template>
      </p>
    </div>

    <div v-if="phase === 'incoming'" class="d-flex gap-3">
      <Button type="button" variant="destructive" size="lg" aria-label="Decline" @click="phase = 'ended'">
        <PhoneOff :size="18" aria-hidden="true" />
        Decline
      </Button>
      <Button type="button" size="lg" aria-label="Accept" @click="accept">
        <Phone :size="18" aria-hidden="true" />
        Accept
      </Button>
    </div>

    <div v-if="phase === 'active'" class="d-flex gap-3">
      <Button
        type="button"
        variant="outline"
        size="icon"
        :aria-pressed="muted"
        :aria-label="muted ? 'Unmute' : 'Mute'"
        @click="muted = !muted"
      >
        <MicOff v-if="muted" :size="18" />
        <Mic v-else :size="18" />
      </Button>
      <Button type="button" variant="destructive" size="icon" aria-label="End call" @click="phase = 'ended'">
        <PhoneOff :size="18" />
      </Button>
    </div>

    <div v-if="phase === 'ended'" class="d-flex flex-column gap-2">
      <p class="fg-3 small mb-0">Duration {{ clock === "00:00" ? "0:00" : clock }}</p>
      <Button type="button" @click="reset">Simulate another call</Button>
    </div>
  </main>
</template>
