<script setup lang="ts">
import { ref } from "vue";
import { MapPin, Navigation, Star } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Snap = "peek" | "half" | "full";

const places = [
  { id: "p1", name: "Harbor Roasters", meta: "Cafe · 0.2 mi", rating: "4.8" },
  { id: "p2", name: "Pier Market", meta: "Groceries · 0.4 mi", rating: "4.5" },
  { id: "p3", name: "North Lookout", meta: "Park · 0.7 mi", rating: "4.9" },
  { id: "p4", name: "Lantern Books", meta: "Shop · 0.9 mi", rating: "4.6" },
];

const levels: Snap[] = ["peek", "half", "full"];

const snapClass: Record<Snap, string> = {
  peek: "sheetPeek",
  half: "sheetHalf",
  full: "sheetFull",
};

const snap = ref<Snap>("half");
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
    <div :class="$style.frame" aria-label="Phone preview">
      <div :class="$style.map" aria-hidden="true">
        <div :class="$style.pin">
          <MapPin :size="16" />
        </div>
        <div class="position-absolute top-0 start-0 end-0 p-3 d-flex justify-content-between gap-2">
          <Badge variant="secondary">Live map</Badge>
          <Button type="button" size="icon-sm" variant="secondary" aria-label="Recenter map">
            <Navigation :size="14" aria-hidden="true" />
          </Button>
        </div>
      </div>

      <section
        :class="[$style.sheet, $style[snapClass[snap]]]"
        aria-label="Nearby places"
        :aria-expanded="snap !== 'peek'"
      >
        <div :class="$style.handle" aria-hidden="true" />
        <div class="px-3 pb-2 d-flex align-items-center justify-content-between gap-2">
          <div>
            <h1 class="h6 mb-0">Nearby</h1>
            <p class="fg-3 small mb-0">4 places within a mile</p>
          </div>
          <div class="d-flex gap-2" role="group" aria-label="Sheet height">
            <Button
              v-for="level in levels"
              :key="level"
              type="button"
              size="sm"
              :variant="snap === level ? 'default' : 'outline'"
              :aria-pressed="snap === level"
              @click="snap = level"
            >
              {{ level }}
            </Button>
          </div>
        </div>

        <div :class="[$style.sheetBody, 'px-3 pb-4']">
          <ul class="list-unstyled mb-0">
            <li
              v-for="(place, index) in places"
              :key="place.id"
              :class="['py-3 d-flex align-items-center justify-content-between gap-3', { 'border-top': index > 0 }]"
            >
              <div>
                <p class="mb-0 fw-medium">{{ place.name }}</p>
                <p class="fg-3 small mb-0">{{ place.meta }}</p>
              </div>
              <span class="d-inline-flex align-items-center gap-1 small">
                <Star :size="14" aria-hidden="true" />
                {{ place.rating }}
              </span>
            </li>
          </ul>
        </div>
      </section>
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
    position: relative;
    background: var(--background);
    box-shadow: 0 0 0 1px color-mix(in oklab, var(--foreground) 6%, transparent);
  }

  .map {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(180deg, color-mix(in oklab, var(--primary) 12%, transparent), transparent 42%),
      repeating-linear-gradient(
        0deg,
        transparent,
        transparent 27px,
        color-mix(in oklab, var(--border) 70%, transparent) 28px
      ),
      repeating-linear-gradient(
        90deg,
        transparent,
        transparent 27px,
        color-mix(in oklab, var(--border) 70%, transparent) 28px
      ),
      var(--muted);
  }

  .pin {
    position: absolute;
    top: 38%;
    left: 52%;
    transform: translate(-50%, -100%);
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 999px;
    display: grid;
    place-items: center;
    background: var(--foreground);
    color: var(--background);
  }

  .sheet {
    position: absolute;
    inset-inline: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    background: var(--background);
    border-top: 1px solid var(--border);
    border-radius: 1.25rem 1.25rem 0 0;
    transition: height 220ms ease;
    z-index: 2;
  }

  .sheetPeek {
    height: 28%;
  }

  .sheetHalf {
    height: 52%;
  }

  .sheetFull {
    height: 86%;
  }

  .handle {
    width: 2.5rem;
    height: 0.25rem;
    border-radius: 999px;
    background: color-mix(in oklab, var(--foreground) 22%, transparent);
    margin: 0.625rem auto 0.25rem;
  }

  .sheetBody {
    overflow: auto;
    flex: 1;
    min-height: 0;
    overscroll-behavior: contain;
  }

  @media (prefers-reduced-motion: reduce) {
    .sheet {
      transition: none;
    }
  }
}
</style>
