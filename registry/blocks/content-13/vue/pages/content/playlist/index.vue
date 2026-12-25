<script setup lang="ts">
import { computed, ref } from "vue";
import { Pause, Play, SkipBack, SkipForward } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

const tracks = [
  { id: "1", title: "Opening theme", artist: "Acme Ensemble", length: "2:14" },
  { id: "2", title: "Measure twice", artist: "Okello", length: "3:48" },
  { id: "3", title: "Hairline rules", artist: "North Studio", length: "4:02" },
  { id: "4", title: "Footnote waltz", artist: "Desk Quartet", length: "3:21" },
  { id: "5", title: "Closing credits", artist: "Acme Ensemble", length: "2:55" },
];

// Light outline buttons on the dark now-playing panel.
const outlineOnDark = {
  "--bs-btn-color": "var(--background)",
  "--bs-btn-bg": "transparent",
  "--bs-btn-border-color": "color-mix(in oklab, var(--background) 45%, transparent)",
  "--bs-btn-hover-color": "var(--background)",
  "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 12%, transparent)",
  "--bs-btn-hover-border-color": "var(--background)",
};

const solidOnDark = {
  "--bs-btn-color": "var(--foreground)",
  "--bs-btn-bg": "var(--background)",
  "--bs-btn-border-color": "var(--background)",
  "--bs-btn-hover-color": "var(--foreground)",
  "--bs-btn-hover-bg": "color-mix(in oklab, var(--background) 90%, var(--foreground))",
  "--bs-btn-hover-border-color": "var(--background)",
};

const currentId = ref("2");
const playing = ref(true);

const currentIndex = computed(() => tracks.findIndex((track) => track.id === currentId.value));
const current = computed(() => tracks[currentIndex.value] ?? tracks[0]!);
const queue = computed(() => tracks.filter((track) => track.id !== current.value.id));

function play(id: string) {
  currentId.value = id;
  playing.value = true;
}

function playAt(offset: number) {
  const next = tracks[(currentIndex.value + offset + tracks.length) % tracks.length];
  if (!next) return;
  play(next.id);
}
</script>

<template>
  <section class="px-7 py-11">
    <div class="mx-auto" style="max-width: 56rem">
      <Row :gutter="6">
        <Col :span="12" :lg="5">
          <div class="p-5 d-flex flex-column gap-4" style="background: var(--foreground); color: var(--background)">
            <Badge
              variant="outline"
              class="align-self-start"
              style="border-color: color-mix(in oklab, var(--background) 40%, transparent); color: inherit"
            >
              Now playing
            </Badge>
            <Image
              fluid
              src="/placeholder.svg"
              alt=""
              class="w-100 object-fit-cover"
              style="aspect-ratio: 1; border: 1px solid color-mix(in oklab, var(--background) 25%, transparent)"
            />
            <div>
              <h1 class="h4 mb-1" style="letter-spacing: -0.02em; color: inherit">{{ current.title }}</h1>
              <p class="mb-0" style="opacity: 0.75">{{ current.artist }}</p>
            </div>
            <div class="d-flex align-items-center justify-content-center gap-2">
              <Button
                type="button"
                size="icon"
                variant="outline"
                aria-label="Previous track"
                :style="outlineOnDark"
                @click="playAt(-1)"
              >
                <SkipBack aria-hidden="true" />
              </Button>
              <Button
                type="button"
                size="icon"
                :aria-label="playing ? 'Pause' : 'Play'"
                :style="solidOnDark"
                @click="playing = !playing"
              >
                <Pause v-if="playing" aria-hidden="true" />
                <Play v-else aria-hidden="true" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="outline"
                aria-label="Next track"
                :style="outlineOnDark"
                @click="playAt(1)"
              >
                <SkipForward aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Col>

        <Col :span="12" :lg="7">
          <div class="d-flex align-items-baseline justify-content-between gap-3 mb-3">
            <h2 class="h5 mb-0">Up next</h2>
            <p class="fg-3 small mb-0">{{ queue.length }} in queue</p>
          </div>
          <ul class="list-unstyled d-flex flex-column mb-0">
            <li v-for="(track, index) in queue" :key="track.id">
              <button
                type="button"
                class="btn btn-text w-100 justify-content-between px-2 py-3"
                @click="play(track.id)"
              >
                <span class="d-flex align-items-center gap-3 text-start min-w-0">
                  <span class="fg-3 font-tabular-nums" style="width: 1.25rem">{{ index + 1 }}</span>
                  <span class="d-flex flex-column min-w-0">
                    <span class="fw-semibold text-truncate">{{ track.title }}</span>
                    <span class="fg-3 small text-truncate">{{ track.artist }}</span>
                  </span>
                </span>
                <span class="fg-3 small font-tabular-nums">{{ track.length }}</span>
              </button>
              <Separator v-if="index < queue.length - 1" />
            </li>
          </ul>
        </Col>
      </Row>
    </div>
  </section>
</template>
