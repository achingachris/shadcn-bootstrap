<script setup lang="ts">
import { ref } from "vue";
import { Pause, Play, RotateCcw, RotateCw } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Image } from "@/components/ui/image";

const speeds = [0.75, 1, 1.25, 1.5, 2] as const;
const DURATION = 48 * 60 + 12;

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const playing = ref(false);
const position = ref(12 * 60 + 40);
const speed = ref<(typeof speeds)[number]>(1);

function skip(delta: number) {
  position.value = Math.min(DURATION, Math.max(0, position.value + delta));
}
</script>

<template>
  <section class="px-7 py-11">
    <div class="mx-auto" style="max-width: 56rem">
      <Row :gutter="6">
        <Col :span="12" :lg="5">
          <div class="border p-4 d-flex flex-column gap-4">
            <Image fluid src="/placeholder.svg" alt="" class="w-100 object-fit-cover border" style="aspect-ratio: 1" />
            <div>
              <Badge variant="outline" class="mb-2">Episode 48</Badge>
              <h1 class="h4 mb-1" style="letter-spacing: -0.02em">Measuring a reading column</h1>
              <p class="fg-3 small mb-0">Design Systems Weekly · May 12, 2026</p>
            </div>

            <div class="d-flex flex-column gap-2">
              <Progress :value="(position / DURATION) * 100" aria-label="Episode progress" />
              <div class="d-flex justify-content-between small fg-3 font-tabular-nums">
                <span>{{ formatTime(position) }}</span>
                <span>{{ formatTime(DURATION) }}</span>
              </div>
            </div>

            <div class="d-flex align-items-center justify-content-center gap-2">
              <Button type="button" variant="outline" size="icon" aria-label="Skip back 15 seconds" @click="skip(-15)">
                <RotateCcw aria-hidden="true" />
              </Button>
              <Button type="button" size="icon" :aria-label="playing ? 'Pause' : 'Play'" @click="playing = !playing">
                <Pause v-if="playing" aria-hidden="true" />
                <Play v-else aria-hidden="true" />
              </Button>
              <Button type="button" variant="outline" size="icon" aria-label="Skip forward 30 seconds" @click="skip(30)">
                <RotateCw aria-hidden="true" />
              </Button>
            </div>

            <div class="d-flex flex-wrap justify-content-center gap-1" role="group" aria-label="Playback speed">
              <Button
                v-for="value in speeds"
                :key="value"
                type="button"
                size="sm"
                :variant="speed === value ? 'default' : 'outline'"
                :aria-pressed="speed === value"
                @click="speed = value"
              >
                {{ value }}x
              </Button>
            </div>
          </div>
        </Col>

        <Col :span="12" :lg="7">
          <h2 class="h5 mb-3">Show notes</h2>
          <ol class="d-flex flex-column gap-3 ps-4 mb-0">
            <li>
              <button type="button" class="btn btn-text btn-sm p-0 align-baseline" @click="position = 90">
                <span class="font-tabular-nums me-2">1:30</span>
                Why line length still matters on wide screens
              </button>
            </li>
            <li>
              <button type="button" class="btn btn-text btn-sm p-0 align-baseline" @click="position = 760">
                <span class="font-tabular-nums me-2">12:40</span>
                Captions that work as a table of figures
              </button>
            </li>
            <li>
              <button type="button" class="btn btn-text btn-sm p-0 align-baseline" @click="position = 1680">
                <span class="font-tabular-nums me-2">28:00</span>
                Footnotes versus sidebars
              </button>
            </li>
          </ol>
          <Separator class="my-4" />
          <p class="mb-0" style="max-width: 36rem">
            Guests walk through a published article and mark where the measure breaks. Links from the episode
            land in the resources list after the credits.
          </p>
        </Col>
      </Row>
    </div>
  </section>
</template>
