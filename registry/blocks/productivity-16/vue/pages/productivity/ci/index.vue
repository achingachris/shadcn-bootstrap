<script setup lang="ts">
import { computed, ref, type Component } from "vue";
import { CheckCircle2, Circle, LoaderCircle, XCircle } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

type JobStatus = "success" | "running" | "failed" | "pending";

interface Job {
  id: string;
  name: string;
  stage: string;
  status: JobStatus;
  duration: string;
  log: string;
}

const jobs: Job[] = [
  {
    id: "j1",
    name: "Install",
    stage: "Setup",
    status: "success",
    duration: "18s",
    log: "$ npm ci\nadded 842 packages in 17s\n",
  },
  {
    id: "j2",
    name: "Lint",
    stage: "Verify",
    status: "success",
    duration: "24s",
    log: "$ npm run lint\n✔ No stylelint issues\n",
  },
  {
    id: "j3",
    name: "Typecheck",
    stage: "Verify",
    status: "running",
    duration: "—",
    log: "$ npm run typecheck\nChecking React…\n",
  },
  {
    id: "j4",
    name: "Docs build",
    stage: "Build",
    status: "pending",
    duration: "—",
    log: "Waiting for Typecheck…\n",
  },
  {
    id: "j5",
    name: "Publish dry-run",
    stage: "Release",
    status: "pending",
    duration: "—",
    log: "Waiting for Docs build…\n",
  },
];

const stages = ["Setup", "Verify", "Build", "Release"];

const statusIcon: Record<JobStatus, Component> = {
  success: CheckCircle2,
  running: LoaderCircle,
  failed: XCircle,
  pending: Circle,
};

const stageSummaries = stages.map((stage) => {
  const stageJobs = jobs.filter((job) => job.stage === stage);
  const failed = stageJobs.some((job) => job.status === "failed");
  const running = stageJobs.some((job) => job.status === "running");
  const done = stageJobs.every((job) => job.status === "success");
  return {
    stage,
    variant: failed ? "destructive" : done ? "secondary" : "outline",
    label: failed ? "Failed" : running ? "Running" : done ? "Passed" : "Queued",
  } as const;
});

const selectedId = ref("j3");
const selected = computed(() => jobs.find((job) => job.id === selectedId.value) ?? jobs[0]);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Pipeline · #1842</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">CI pipeline</h1>
      </div>
      <Badge variant="outline">Running</Badge>
    </header>

    <div class="d-flex flex-wrap gap-2">
      <div
        v-for="summary in stageSummaries"
        :key="summary.stage"
        class="border px-3 py-2 d-flex align-items-center gap-2"
        style="border-radius: var(--radius)"
      >
        <span class="small fw-medium">{{ summary.stage }}</span>
        <Badge :variant="summary.variant">{{ summary.label }}</Badge>
      </div>
    </div>

    <Row class="g-4">
      <Col :lg="5">
        <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
          <li v-for="(job, idx) in jobs" :key="job.id" :class="{ 'border-top': idx > 0 }">
            <button
              type="button"
              :class="[
                'w-100 text-start border-0 p-3 d-flex align-items-center justify-content-between gap-3',
                job.id === selected.id ? 'bg-1' : 'bg-transparent',
              ]"
              style="cursor: pointer"
              @click="selectedId = job.id"
            >
              <span class="d-flex align-items-center gap-2 small">
                <component :is="statusIcon[job.status]" :size="14" aria-hidden="true" />
                <span>
                  <span class="fw-medium d-block">{{ job.name }}</span>
                  <span class="fg-3" style="font-size: 0.75rem">{{ job.stage }}</span>
                </span>
              </span>
              <span class="font-monospace fg-3" style="font-size: 0.75rem">{{ job.duration }}</span>
            </button>
          </li>
        </ul>
      </Col>

      <Col :lg="7">
        <section class="border h-100 d-flex flex-column" style="border-radius: var(--radius)">
          <div class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-2">
            <h2 class="h6 mb-0">Logs · {{ selected.name }}</h2>
            <Button type="button" size="sm" variant="outline">Download</Button>
          </div>
          <pre
            class="mb-0 p-4 font-monospace small flex-grow-1 overflow-auto bg-1"
            style="white-space: pre-wrap; min-height: 16rem; border-radius: 0 0 var(--radius) var(--radius)"
          >{{ selected.log }}</pre>
        </section>
      </Col>
    </Row>
  </main>
</template>
