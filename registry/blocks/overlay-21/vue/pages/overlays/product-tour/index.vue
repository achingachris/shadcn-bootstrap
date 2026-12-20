<script setup lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

const steps = [
  {
    id: "search",
    title: "Search anything",
    body: "Jump to projects, people, and settings from one field.",
  },
  {
    id: "metrics",
    title: "Watch the pulse",
    body: "These three numbers update every hour from billing and support.",
  },
  {
    id: "actions",
    title: "Primary actions live here",
    body: "Invite people or create a project without leaving the home page.",
  },
] as const;

const metrics = [
  ["Open tasks", "18"],
  ["Seats used", "38"],
  ["NPS", "64"],
];

const active = ref(0);
const running = ref(true);
const step = computed(() => steps[active.value]);

function restart() {
  running.value = true;
  active.value = 0;
}
</script>

<template>
  <main class="min-vh-100 px-7 py-9 position-relative">
    <div v-if="running" :class="$style.veil" aria-hidden="true" />

    <div class="mx-auto position-relative" :style="{ maxWidth: '56rem', zIndex: running ? 2 : undefined }">
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
        <div>
          <p class="fg-3 small mb-2">Home</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Northwind</h1>
        </div>
        <div id="tour-actions" :class="['d-flex gap-2', running && step.id === 'actions' ? $style.spotlight : '']">
          <Button variant="outline">Invite</Button>
          <Button>New project</Button>
        </div>
      </div>

      <div class="mb-5 position-relative">
        <label class="visually-hidden" for="tour-search">Search</label>
        <input
          id="tour-search"
          :class="['form-control', running && step.id === 'search' ? $style.spotlight : '']"
          placeholder="Search projects, people, settings"
          readonly
        />
        <Card v-if="running && step.id === 'search'" :class="$style.coach">
          <CardHeader>
            <CardTitle>Step {{ active + 1 }} of {{ steps.length }}</CardTitle>
            <CardDescription>{{ step.title }}</CardDescription>
          </CardHeader>
          <CardContent>
            <p class="small mb-0">{{ step.body }}</p>
          </CardContent>
          <CardFooter class="d-flex justify-content-between gap-2">
            <Button size="sm" variant="ghost" @click="running = false">Skip</Button>
            <Button size="sm" @click="active = 1">Next</Button>
          </CardFooter>
        </Card>
      </div>

      <Row id="tour-metrics" :gutter="4" :class="running && step.id === 'metrics' ? $style.spotlight : undefined">
        <Col v-for="[label, value] in metrics" :key="label" :span="12" :md="4">
          <div class="border-top pt-3">
            <p class="fg-3 small mb-1">{{ label }}</p>
            <p class="h4 mb-0" style="letter-spacing: -0.03em">{{ value }}</p>
          </div>
        </Col>
      </Row>
      <Card v-if="running && step.id === 'metrics'" :class="$style.coach">
        <CardHeader>
          <CardTitle>Step {{ active + 1 }} of {{ steps.length }}</CardTitle>
          <CardDescription>{{ step.title }}</CardDescription>
        </CardHeader>
        <CardContent>
          <p class="small mb-0">{{ step.body }}</p>
        </CardContent>
        <CardFooter class="d-flex justify-content-between gap-2">
          <Button size="sm" variant="ghost" @click="active = 0">Back</Button>
          <Button size="sm" @click="active = 2">Next</Button>
        </CardFooter>
      </Card>

      <Card v-if="running && step.id === 'actions'" :class="$style.coach" style="right: 0">
        <CardHeader>
          <CardTitle>Step {{ active + 1 }} of {{ steps.length }}</CardTitle>
          <CardDescription>{{ step.title }}</CardDescription>
        </CardHeader>
        <CardContent>
          <p class="small mb-0">{{ step.body }}</p>
        </CardContent>
        <CardFooter class="d-flex justify-content-between gap-2">
          <Button size="sm" variant="ghost" @click="active = 1">Back</Button>
          <Button size="sm" @click="running = false">Done</Button>
        </CardFooter>
      </Card>

      <Button v-if="!running" class="mt-6" variant="outline" @click="restart">Restart tour</Button>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .spotlight {
    position: relative;
    z-index: 2;
    outline: 2px solid var(--foreground);
    outline-offset: 4px;
    border-radius: calc(var(--radius) + 2px);
    background: var(--background);
  }

  .veil {
    position: fixed;
    inset: 0;
    z-index: 1;
    background: color-mix(in oklch, var(--foreground) 28%, transparent);
  }

  .coach {
    position: absolute;
    z-index: 3;
    width: min(100%, 18rem);
    margin-top: 0.75rem;
  }

  @media (prefers-reduced-motion: reduce) {
    .spotlight {
      transition: none;
    }
  }
}
</style>
