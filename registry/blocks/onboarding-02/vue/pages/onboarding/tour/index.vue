<script setup lang="ts">
import { computed, ref } from "vue";
import { ArrowLeft, ArrowRight, Check, Mail, ShieldCheck, Sparkles, Users } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Progress } from "@/components/ui/progress";

const slides = [
  {
    icon: Sparkles,
    eyebrow: "Drafts",
    title: "Start with a plain note, not a ticket maze.",
    body: "Every project begins as one shared brief. Anyone on the team can read the context without hunting through chat.",
    metric: "1 brief per project",
    note: "No required fields to open a draft.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Reviews",
    title: "Keep comments next to the line they change.",
    body: "Reviewers approve in one click, and the decision stays pinned to the version that shipped.",
    metric: "Inline sign-off",
    note: "Every approval records who and when.",
  },
  {
    icon: Mail,
    eyebrow: "Friday note",
    title: "Close the week without building a slide deck.",
    body: "Acme gathers what shipped and what is blocked into one calm weekly letter you can edit before sending.",
    metric: "Sent Fridays at 16:00",
    note: "Skip or reschedule any week.",
  },
  {
    icon: Users,
    eyebrow: "Guests",
    title: "Invite clients to one project, nothing else.",
    body: "External reviewers see only the brief you share. Internal notes and other workspaces stay private.",
    metric: "Scoped access",
    note: "Revoke a guest link in one click.",
  },
];

const index = ref(0);
const finished = ref(false);

const slide = computed(() => slides[index.value]!);
const isLast = computed(() => index.value === slides.length - 1);

function back() {
  index.value = Math.max(0, index.value - 1);
}

function next() {
  if (isLast.value) finished.value = true;
  else index.value += 1;
}

function goTo(i: number) {
  finished.value = false;
  index.value = i;
}

function replay() {
  finished.value = false;
  index.value = 0;
}

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="min-vh-100 d-flex flex-column justify-content-between p-7 md:p-11">
    <header class="d-flex flex-column gap-3 mx-auto w-100" style="max-width: 56rem">
      <div class="d-flex align-items-center justify-content-between gap-3">
        <span class="fw-semibold">Acme</span>
        <div class="d-flex align-items-center gap-3">
          <span class="fg-3 small" style="font-variant-numeric: tabular-nums">0{{ index + 1 }} / 0{{ slides.length }}</span>
          <Button type="button" variant="ghost" size="sm" @click="finished = true">Skip tour</Button>
        </div>
      </div>
      <Progress :value="((index + 1) / slides.length) * 100" aria-label="Onboarding tour progress" />
    </header>

    <section class="mx-auto w-100 my-5" style="max-width: 56rem">
      <div v-if="finished" role="status" class="border-top border-bottom py-7 d-flex flex-column align-items-start gap-3">
        <Check :size="24" aria-hidden="true" />
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">You are ready to jump in.</h1>
        <p class="fg-3 mb-0" style="max-width: 30rem">
          You can reopen this walkthrough anytime from the help menu.
        </p>
        <div class="d-flex gap-2 pt-2">
          <Button as="a" href="#">Open workspace</Button>
          <Button type="button" variant="outline" @click="replay">Replay tour</Button>
        </div>
      </div>
      <Row v-else :gutter="6" class="align-items-center">
        <Col :span="12" :lg="6">
          <div
            class="bg-1 border p-6 md:p-7 d-flex flex-column justify-content-between"
            style="min-height: 19rem; border-radius: calc(var(--radius) + 6px)"
          >
            <div class="d-flex align-items-center justify-content-between">
              <span
                class="d-inline-flex align-items-center justify-content-center border bg-body"
                style="width: 2.75rem; height: 2.75rem; border-radius: var(--radius)"
              >
                <component :is="slide.icon" :size="20" aria-hidden="true" />
              </span>
              <span class="fg-3 small font-monospace">0{{ index + 1 }}</span>
            </div>
            <div class="border-top pt-4">
              <p class="fw-semibold mb-1" style="font-size: 1.5rem; letter-spacing: -0.03em">{{ slide.metric }}</p>
              <p class="fg-3 small mb-0">{{ slide.note }}</p>
            </div>
          </div>
        </Col>

        <Col :span="12" :lg="6">
          <div class="d-flex flex-column gap-3">
            <p class="fg-3 small mb-0">{{ slide.eyebrow }}</p>
            <h1 class="mb-0" style="font-size: clamp(1.85rem, 3.5vw, 2.75rem); letter-spacing: -0.04em; line-height: 1.04">
              {{ slide.title }}
            </h1>
            <p class="fg-3 mb-0" style="font-size: 1.0625rem; line-height: 1.55">{{ slide.body }}</p>
          </div>
        </Col>
      </Row>
    </section>

    <footer
      class="mx-auto w-100 border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3"
      style="max-width: 56rem"
    >
      <Button type="button" variant="outline" :disabled="finished || index === 0" @click="back">
        <ArrowLeft :size="15" aria-hidden="true" />
        Back
      </Button>

      <div class="d-flex align-items-center gap-2" role="group" aria-label="Tour slides">
        <button
          v-for="(item, i) in slides"
          :key="item.eyebrow"
          type="button"
          :aria-label="`Slide ${i + 1}: ${item.eyebrow}`"
          :aria-current="!finished && i === index ? 'step' : undefined"
          :style="{
            width: !finished && i === index ? '1.75rem' : '0.5rem',
            height: '0.5rem',
            padding: 0,
            border: 0,
            borderRadius: '999px',
            background: !finished && i === index ? 'var(--foreground)' : 'var(--border)',
            cursor: 'pointer',
          }"
          @click="goTo(i)"
        />
      </div>

      <Button type="button" :disabled="finished" @click="next">
        {{ isLast ? "Finish" : "Next" }}
        <ArrowRight :size="15" aria-hidden="true" />
      </Button>
    </footer>
  </main>
</template>
