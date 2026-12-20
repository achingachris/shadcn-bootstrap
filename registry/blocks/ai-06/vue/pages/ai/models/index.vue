<script setup lang="ts">
import { computed, ref } from "vue";
import { Bot, Check, Gauge, Search, Sparkles } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";

type Model = {
  id: string;
  name: string;
  kind: "Model" | "Agent";
  blurb: string;
  capabilities: string[];
  latency: string;
  context: string;
};

const models: Model[] = [
  {
    id: "flash",
    name: "Flash 4",
    kind: "Model",
    blurb: "Fast drafts and short answers inside the editor.",
    capabilities: ["Chat", "Rewrite", "Summarize"],
    latency: "~1.2s",
    context: "128k",
  },
  {
    id: "scholar",
    name: "Scholar",
    kind: "Agent",
    blurb: "Multi-step research with citations and tool traces.",
    capabilities: ["Web search", "Citations", "Long context"],
    latency: "~8s",
    context: "200k",
  },
  {
    id: "coder",
    name: "Coder",
    kind: "Agent",
    blurb: "Reads the workspace, proposes patches, runs light checks.",
    capabilities: ["Code edit", "Diff preview", "Tests"],
    latency: "~5s",
    context: "256k",
  },
];

const selected = ref("flash");
const active = computed(() => models.find((model) => model.id === selected.value) ?? models[0]);
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 64rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
      <div>
        <p class="small fg-3 mb-1">Routing</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Model and agent</h1>
        <p class="fg-3 mb-0">Pick a profile by capability, not by marketing name.</p>
      </div>
      <Badge variant="outline">{{ active.kind }}</Badge>
    </header>

    <Row class="g-3 mb-5">
      <Col v-for="model in models" :key="model.id" :md="4">
        <button
          type="button"
          class="w-100 text-start border bg-body p-0 h-100"
          :style="{
            borderRadius: 'var(--radius)',
            borderColor: model.id === selected ? 'var(--foreground)' : undefined,
            outline: model.id === selected ? '1px solid var(--foreground)' : undefined,
          }"
          :aria-pressed="model.id === selected"
          @click="selected = model.id"
        >
          <Card class="border-0 h-100">
            <CardHeader>
              <div class="d-flex align-items-center justify-content-between gap-2">
                <CardTitle class="d-flex align-items-center gap-2 mb-0">
                  <Bot v-if="model.kind === 'Agent'" :size="16" aria-hidden="true" />
                  <Sparkles v-else :size="16" aria-hidden="true" />
                  {{ model.name }}
                </CardTitle>
                <Check v-if="model.id === selected" :size="16" aria-hidden="true" />
              </div>
              <CardDescription>{{ model.blurb }}</CardDescription>
            </CardHeader>
            <CardContent class="d-flex flex-wrap gap-2">
              <Chip v-for="cap in model.capabilities" :key="cap" variant="outline">{{ cap }}</Chip>
            </CardContent>
          </Card>
        </button>
      </Col>
    </Row>

    <section class="border p-4" style="border-radius: var(--radius)">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
        <div>
          <h2 class="h5 mb-1">{{ active.name }}</h2>
          <p class="fg-3 small mb-0">Default for new chats in this workspace</p>
        </div>
        <Button type="button" size="sm">Use {{ active.name }}</Button>
      </div>
      <Separator class="mb-3" />
      <div class="d-flex flex-wrap gap-4">
        <div class="d-flex align-items-center gap-2">
          <Gauge :size="16" aria-hidden="true" class="fg-3" />
          <div>
            <p class="small fg-3 mb-0">Latency</p>
            <p class="mb-0 fw-medium" style="font-variant-numeric: tabular-nums">{{ active.latency }}</p>
          </div>
        </div>
        <div class="d-flex align-items-center gap-2">
          <Search :size="16" aria-hidden="true" class="fg-3" />
          <div>
            <p class="small fg-3 mb-0">Context window</p>
            <p class="mb-0 fw-medium" style="font-variant-numeric: tabular-nums">{{ active.context }} tokens</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
