<script setup lang="ts">
import { ref } from "vue";
import { Mic, MicOff, MonitorUp, PhoneOff, Video, VideoOff } from "@lucide/vue";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const people = [
  { id: "1", name: "You", initials: "YA", self: true },
  { id: "2", name: "Mei Lin", initials: "ML" },
  { id: "3", name: "Samir", initials: "SR" },
  { id: "4", name: "Elena", initials: "EV" },
  { id: "5", name: "Jon", initials: "JP" },
  { id: "6", name: "Amina", initials: "AK" },
] as { id: string; name: string; initials: string; self?: boolean }[];

// Outline buttons drawn light on the dark stage.
const onStage = {
  "--bs-btn-color": "var(--background)",
  "--bs-btn-bg": "transparent",
  "--bs-btn-border-color": "color-mix(in oklab, var(--background) 40%, transparent)",
  "--bs-btn-hover-color": "var(--background)",
  "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 12%, transparent)",
  "--bs-btn-hover-border-color": "var(--background)",
};

const mic = ref(true);
const cam = ref(true);
const sharing = ref(false);
const ended = ref(false);
</script>

<template>
  <main
    v-if="ended"
    class="p-7 d-flex flex-column align-items-center justify-content-center gap-3"
    style="min-height: 28rem"
  >
    <h1 class="h3 mb-0">Call ended</h1>
    <p class="fg-3 mb-0">You were in Design critique for 24 minutes.</p>
    <Button type="button" @click="ended = false">Rejoin</Button>
  </main>
  <main v-else class="p-4 md:p-7">
    <div :class="$style.stage">
      <div>
        <div class="px-3 pt-3 d-flex align-items-center justify-content-between" style="color: inherit">
          <div>
            <h1 class="h6 mb-0" style="color: inherit">Design critique</h1>
            <p class="small mb-0" style="color: inherit; opacity: 0.7">24:18</p>
          </div>
          <Badge v-if="sharing" style="color: inherit; border-color: currentColor">Sharing screen</Badge>
        </div>
        <div :class="$style.grid" role="list" aria-label="Participants">
          <div v-for="p in people" :key="p.id" :class="$style.tile" role="listitem" :aria-label="p.name">
            <div class="d-flex flex-column align-items-center gap-2" style="color: inherit">
              <Avatar>
                <AvatarFallback>{{ p.initials }}</AvatarFallback>
              </Avatar>
              <span class="small" style="color: inherit">{{ p.name }}{{ p.self && !cam ? " · camera off" : "" }}{{ p.self && !mic ? " · muted" : "" }}</span>
            </div>
          </div>
        </div>
      </div>
      <div :class="$style.controls">
        <Button
          type="button"
          size="icon"
          variant="outline"
          :aria-pressed="!mic"
          :aria-label="mic ? 'Mute microphone' : 'Unmute microphone'"
          :style="onStage"
          @click="mic = !mic"
        >
          <Mic v-if="mic" :size="18" />
          <MicOff v-else :size="18" />
        </Button>
        <Button
          type="button"
          size="icon"
          variant="outline"
          :aria-pressed="!cam"
          :aria-label="cam ? 'Turn camera off' : 'Turn camera on'"
          :style="onStage"
          @click="cam = !cam"
        >
          <Video v-if="cam" :size="18" />
          <VideoOff v-else :size="18" />
        </Button>
        <Button
          type="button"
          size="icon"
          variant="outline"
          :aria-pressed="sharing"
          aria-label="Share screen"
          :style="onStage"
          @click="sharing = !sharing"
        >
          <MonitorUp :size="18" />
        </Button>
        <Button type="button" size="icon" variant="destructive" aria-label="Leave call" @click="ended = true">
          <PhoneOff :size="18" />
        </Button>
      </div>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .stage {
    min-height: 28rem;
    background: var(--foreground);
    color: var(--background);
    border-radius: var(--radius);
    display: grid;
    grid-template-rows: 1fr auto;
    overflow: hidden;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.5rem;
    padding: 0.75rem;
  }

  .tile {
    background: color-mix(in oklab, var(--background) 12%, transparent);
    border-radius: calc(var(--radius) - 2px);
    min-height: 8rem;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .controls {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem;
    background: color-mix(in oklab, var(--background) 8%, transparent);
  }

  @media (min-width: 768px) {
    .grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
}
</style>
