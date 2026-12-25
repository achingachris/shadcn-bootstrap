<script setup lang="ts">
import { computed, ref } from "vue";
import { ArrowRight } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Col, Row } from "@/components/ui/grid";

const tasks = ref([
  { id: "f1", label: "Approve v2.18.0 release checklist", done: true },
  { id: "f2", label: "Review EU webhook latency postmortem", done: false },
  { id: "f3", label: "Sign off Q2 enterprise renewal forecast", done: false },
]);
const remaining = computed(() => tasks.value.filter((t) => !t.done).length);

const invertedOutlineBtn = {
  "--bs-btn-color": "var(--background)",
  "--bs-btn-bg": "transparent",
  "--bs-btn-border-color": "color-mix(in oklch, var(--background) 32%, transparent)",
  "--bs-btn-hover-color": "var(--foreground)",
  "--bs-btn-hover-bg": "var(--background)",
  "--bs-btn-hover-border-color": "var(--background)",
};

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 68rem">
    <Row class="g-4">
      <Col :lg="7">
        <section
          class="p-5 md:p-7 h-100 d-flex flex-column justify-content-between gap-5"
          style="background: var(--foreground); color: var(--background); border-radius: var(--radius)"
        >
          <div>
            <p class="small mb-2" style="opacity: 0.7">Wednesday, May 2 · Acme Workspace</p>
            <h1 class="h2 mb-2" style="color: inherit; letter-spacing: -0.04em">Good morning, Amara.</h1>
            <p class="mb-0 small" style="opacity: 0.78; max-width: 34rem">
              You have {{ remaining }} priority items left today and 2 pull requests waiting for sign-off before the 15:00
              deploy window.
            </p>
          </div>
          <div class="d-flex flex-wrap gap-2">
            <Button variant="outline" :style="invertedOutlineBtn" as="a" href="#">
              Open release queue
              <ArrowRight :size="14" aria-hidden="true" />
            </Button>
          </div>
        </section>
      </Col>

      <Col :lg="5">
        <section class="border p-5 h-100 d-flex flex-column justify-content-between gap-4" style="border-radius: var(--radius)">
          <div>
            <div class="d-flex align-items-center justify-content-between mb-3">
              <h2 class="h6 mb-0">Today's focus</h2>
              <span class="fg-3 small font-monospace">{{ tasks.length - remaining }}/{{ tasks.length }}</span>
            </div>
            <ul class="list-unstyled mb-0 d-flex flex-column gap-3">
              <li v-for="task in tasks" :key="task.id" class="d-flex align-items-start gap-2">
                <Checkbox :id="task.id" v-model="task.done" />
                <label
                  :for="task.id"
                  :class="['small', { 'fg-3 text-decoration-line-through': task.done }]"
                  style="cursor: pointer"
                >
                  {{ task.label }}
                </label>
              </li>
            </ul>
          </div>
          <p class="fg-3 small mb-0 border-top pt-3">Next standup in 35 minutes · #platform-core</p>
        </section>
      </Col>
    </Row>
  </main>
</template>
