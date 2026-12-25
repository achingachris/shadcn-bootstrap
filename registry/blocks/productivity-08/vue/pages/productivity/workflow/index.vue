<script setup lang="ts">
import { computed, ref } from "vue";
import { Plus } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

interface NodeItem {
  id: string;
  label: string;
  kind: "Trigger" | "Action" | "Filter";
  x: number;
  y: number;
  enabled: boolean;
}

const seed: NodeItem[] = [
  { id: "n1", label: "Issue opened", kind: "Trigger", x: 8, y: 18, enabled: true },
  { id: "n2", label: "Label = blocks", kind: "Filter", x: 38, y: 18, enabled: true },
  { id: "n3", label: "Post to Slack", kind: "Action", x: 68, y: 18, enabled: true },
  { id: "n4", label: "Assign owner", kind: "Action", x: 38, y: 58, enabled: false },
];

const nodes = ref<NodeItem[]>(seed);
const selectedId = ref("n2");
const selected = computed(() => nodes.value.find((node) => node.id === selectedId.value) ?? nodes.value[0]);

function updateSelected(patch: Partial<NodeItem>) {
  const id = selected.value.id;
  nodes.value = nodes.value.map((node) => (node.id === id ? { ...node, ...patch } : node));
}

// The inspector's controls read the selected node and write back through updateSelected.
const label = computed({
  get: () => selected.value.label,
  set: (value: string | number | undefined) => updateSelected({ label: String(value ?? "") }),
});
const kind = computed({
  get: () => selected.value.kind,
  set: (value: NodeItem["kind"]) => updateSelected({ kind: value }),
});

function addNode() {
  const id = `n${Date.now()}`;
  nodes.value = [...nodes.value, { id, label: "New action", kind: "Action", x: 68, y: 58, enabled: true }];
  selectedId.value = id;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 78rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Automations</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Workflow editor</h1>
      </div>
      <Button type="button" size="sm" @click="addNode">
        <Plus :size="14" aria-hidden="true" />
        Add node
      </Button>
    </header>

    <Row class="g-4">
      <Col :lg="8">
        <div :class="['border', $style.board]">
          <svg :class="$style.edge" aria-hidden="true">
            <line x1="19%" y1="28%" x2="38%" y2="28%" stroke="var(--border)" stroke-width="2" />
            <line x1="49%" y1="28%" x2="68%" y2="28%" stroke="var(--border)" stroke-width="2" />
            <line x1="43.5%" y1="34%" x2="43.5%" y2="58%" stroke="var(--border)" stroke-width="2" stroke-dasharray="4 4" />
          </svg>
          <button
            v-for="node in nodes"
            :key="node.id"
            type="button"
            :class="$style.node"
            :data-selected="node.id === selected.id"
            :style="{ left: `${node.x}%`, top: `${node.y}%`, opacity: node.enabled ? 1 : 0.55 }"
            @click="selectedId = node.id"
          >
            <Badge variant="outline" class="mb-2">{{ node.kind }}</Badge>
            <p class="small fw-medium mb-0">{{ node.label }}</p>
          </button>
        </div>
      </Col>

      <Col :lg="4">
        <aside class="border p-4 d-flex flex-column gap-4 h-100" style="border-radius: var(--radius)">
          <div>
            <h2 class="h6 mb-1">Inspector</h2>
            <p class="fg-3 small mb-0">Edit the selected node.</p>
          </div>
          <Field>
            <FieldLabel for="node-label">Label</FieldLabel>
            <Input id="node-label" v-model="label" />
          </Field>
          <Field>
            <FieldLabel for="node-kind">Kind</FieldLabel>
            <select id="node-kind" v-model="kind" class="form-control">
              <option>Trigger</option>
              <option>Filter</option>
              <option>Action</option>
            </select>
          </Field>
          <Separator />
          <label class="d-flex align-items-center justify-content-between gap-3" style="cursor: pointer">
            <span class="small">Enabled</span>
            <Switch :model-value="selected.enabled" @update:model-value="(checked) => updateSelected({ enabled: !!checked })" />
          </label>
        </aside>
      </Col>
    </Row>
  </main>
</template>

<style module>
@layer custom {
  .board {
    position: relative;
    min-height: 26rem;
    background-color: var(--bg-1);
    border-radius: var(--radius);
    overflow: hidden;
  }

  .edge {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .node {
    position: absolute;
    width: 11rem;
    padding: 0.75rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--background);
    cursor: pointer;
    text-align: start;
  }

  .node[data-selected="true"] {
    border-color: var(--foreground);
  }
}
</style>
