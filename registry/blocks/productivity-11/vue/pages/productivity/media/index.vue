<script setup lang="ts">
import { computed, ref } from "vue";
import { Download, Trash2, Upload } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";

interface Asset {
  id: string;
  name: string;
  type: string;
  size: string;
  updated: string;
}

const assets: Asset[] = [
  { id: "m1", name: "hero-light.svg", type: "SVG", size: "18 KB", updated: "Today" },
  { id: "m2", name: "hero-dark.svg", type: "SVG", size: "18 KB", updated: "Today" },
  { id: "m3", name: "og-card.png", type: "PNG", size: "240 KB", updated: "Yesterday" },
  { id: "m4", name: "placeholder.svg", type: "SVG", size: "4 KB", updated: "Mon" },
  { id: "m5", name: "avatar-amara.jpg", type: "JPG", size: "96 KB", updated: "Mon" },
  { id: "m6", name: "pipeline-diagram.png", type: "PNG", size: "312 KB", updated: "Sun" },
];

const selected = ref<string[]>(["m1"]);
const focusId = ref("m1");
const focused = computed(() => assets.find((asset) => asset.id === focusId.value) ?? assets[0]);

function toggle(id: string, checked: boolean | undefined) {
  selected.value = checked ? [...selected.value, id] : selected.value.filter((item) => item !== id);
}

function toggleAll() {
  selected.value = selected.value.length === assets.length ? [] : assets.map((a) => a.id);
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 78rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Assets</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Media library</h1>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="outline" :disabled="selected.length === 0">
          <Download :size="14" aria-hidden="true" />
          Download
        </Button>
        <Button type="button" size="sm" variant="outline" :disabled="selected.length === 0">
          <Trash2 :size="14" aria-hidden="true" />
          Delete
        </Button>
        <Button type="button" size="sm">
          <Upload :size="14" aria-hidden="true" />
          Upload
        </Button>
      </div>
    </header>

    <Row class="g-4">
      <Col :lg="8">
        <div class="d-flex align-items-center justify-content-between mb-3">
          <p class="fg-3 small mb-0">{{ selected.length }} selected</p>
          <Button type="button" size="sm" variant="ghost" @click="toggleAll">
            {{ selected.length === assets.length ? "Clear" : "Select all" }}
          </Button>
        </div>
        <Row class="g-3">
          <Col v-for="asset in assets" :key="asset.id" :sm="6" :md="4">
            <article
              :class="['border p-3 h-100 d-flex flex-column gap-3', { 'bg-1': focusId === asset.id }]"
              :style="{
                borderRadius: 'var(--radius)',
                borderColor: selected.includes(asset.id) ? 'var(--foreground)' : undefined,
              }"
            >
              <div class="d-flex align-items-start justify-content-between gap-2">
                <Checkbox
                  :model-value="selected.includes(asset.id)"
                  :aria-label="`Select ${asset.name}`"
                  @update:model-value="(checked) => toggle(asset.id, checked)"
                />
                <Badge variant="outline">{{ asset.type }}</Badge>
              </div>
              <button
                type="button"
                class="border-0 bg-transparent p-0 text-start"
                style="cursor: pointer"
                @click="focusId = asset.id"
              >
                <div
                  class="bg-body border mb-2 d-flex align-items-center justify-content-center"
                  style="aspect-ratio: 4 / 3; border-radius: calc(var(--radius) * 0.75)"
                >
                  <Image src="/placeholder.svg" alt="" :width="48" :height="48" />
                </div>
                <p class="small fw-medium mb-0 text-truncate">{{ asset.name }}</p>
                <p class="fg-3 mb-0" style="font-size: 0.75rem">{{ asset.size }}</p>
              </button>
            </article>
          </Col>
        </Row>
      </Col>

      <Col :lg="4">
        <aside class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
          <h2 class="h6 mb-0">Details</h2>
          <div
            class="bg-1 border d-flex align-items-center justify-content-center"
            style="aspect-ratio: 4 / 3; border-radius: var(--radius)"
          >
            <Image src="/placeholder.svg" alt="" :width="72" :height="72" />
          </div>
          <div>
            <p class="fw-medium mb-1">{{ focused.name }}</p>
            <p class="fg-3 small mb-0">{{ focused.type }} · {{ focused.size }} · Updated {{ focused.updated }}</p>
          </div>
          <dl class="row small mb-0 g-2">
            <dt class="col-4 fg-3">Path</dt>
            <dd class="col-8 mb-0 font-monospace">/media/{{ focused.name }}</dd>
            <dt class="col-4 fg-3">Used in</dt>
            <dd class="col-8 mb-0">3 pages</dd>
          </dl>
        </aside>
      </Col>
    </Row>
  </main>
</template>
