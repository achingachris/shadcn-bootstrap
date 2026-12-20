<script setup lang="ts">
import { ref } from "vue";
import { MapPin } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const stops = [
  { id: "s1", name: "Central Depot", eta: "3 min", status: "On time" },
  { id: "s2", name: "Harbor Bridge", eta: "11 min", status: "Boarding" },
  { id: "s3", name: "Museum Row", eta: "18 min", status: "On time" },
  { id: "s4", name: "West Gate", eta: "26 min", status: "Delayed" },
];

const view = ref("list");

function setView(value: string | string[] | undefined) {
  if (typeof value === "string" && value) view.value = value;
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
    <div :class="$style.frame" aria-label="Phone preview">
      <header class="px-3 pt-3 pb-2 border-bottom">
        <p class="fg-3 small mb-1">Transit</p>
        <h1 class="h5 mb-3" style="letter-spacing: -0.03em">Line 4 arrivals</h1>
        <ToggleGroup
          type="single"
          :model-value="view"
          variant="outline"
          :spacing="0"
          class="w-100"
          aria-label="View mode"
          @update:model-value="setView"
        >
          <ToggleGroupItem value="list" class="flex-fill">List</ToggleGroupItem>
          <ToggleGroupItem value="map" class="flex-fill">Map</ToggleGroupItem>
        </ToggleGroup>
      </header>

      <div v-if="view === 'list'" :class="$style.listPane">
        <ul class="list-unstyled mb-0 px-3">
          <li
            v-for="(stop, index) in stops"
            :key="stop.id"
            :class="['py-3 d-flex align-items-center justify-content-between gap-3', { 'border-top': index > 0 }]"
          >
            <div>
              <p class="mb-0 fw-medium">{{ stop.name }}</p>
              <p class="fg-3 small mb-0">{{ stop.eta }}</p>
            </div>
            <Badge :variant="stop.status === 'Delayed' ? 'destructive' : 'secondary'">
              {{ stop.status }}
            </Badge>
          </li>
        </ul>
      </div>
      <div v-else :class="$style.mapPane" role="img" aria-label="Map of Line 4 stops">
        <div :class="$style.mapCard">
          <div class="d-flex align-items-center gap-2 mb-1">
            <MapPin :size="16" aria-hidden="true" />
            <span class="fw-medium">Harbor Bridge</span>
          </div>
          <p class="fg-3 small mb-0">Next arrival in 11 minutes · Boarding</p>
        </div>
      </div>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .frame {
    width: 100%;
    max-width: 375px;
    height: 720px;
    margin-inline: auto;
    border: 1px solid var(--border);
    border-radius: 1.75rem;
    overflow: hidden;
    background: var(--background);
    display: flex;
    flex-direction: column;
  }

  .mapPane {
    flex: 1;
    min-height: 0;
    background:
      radial-gradient(circle at 40% 45%, color-mix(in oklab, var(--primary) 18%, transparent), transparent 35%),
      repeating-linear-gradient(
        45deg,
        transparent,
        transparent 18px,
        color-mix(in oklab, var(--border) 65%, transparent) 19px
      ),
      var(--muted);
    position: relative;
  }

  .mapCard {
    position: absolute;
    left: 1rem;
    right: 1rem;
    bottom: 1rem;
    padding: 0.875rem 1rem;
    border-radius: var(--radius);
    border: 1px solid var(--border);
    background: var(--background);
  }

  .listPane {
    flex: 1;
    min-height: 0;
    overflow: auto;
    overscroll-behavior: contain;
  }
}
</style>
