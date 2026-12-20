<script setup lang="ts">
import { Download, FileArchive, FileText, Image as ImageIcon } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const resources = [
  {
    name: "Brand guidelines",
    type: "PDF",
    size: "2.4 MB",
    version: "v3.1",
    updated: "May 2026",
    icon: FileText,
  },
  {
    name: "Logo pack",
    type: "ZIP",
    size: "8.1 MB",
    version: "v2.0",
    updated: "April 2026",
    icon: FileArchive,
  },
  {
    name: "Social templates",
    type: "PNG",
    size: "12 MB",
    version: "v1.4",
    updated: "March 2026",
    icon: ImageIcon,
  },
  {
    name: "Press fact sheet",
    type: "PDF",
    size: "640 KB",
    version: "v1.0",
    updated: "February 2026",
    icon: FileText,
  },
];
</script>

<template>
  <section class="px-7 py-11">
    <div class="mx-auto d-flex flex-column gap-5" style="max-width: 44rem">
      <header>
        <h1 class="h2 mb-2" style="letter-spacing: -0.03em">Downloads</h1>
        <p class="fg-3 mb-0">
          Each row shows the format, size, and version so you know what you are fetching before you click.
        </p>
      </header>

      <ul class="list-unstyled d-flex flex-column mb-0">
        <li v-for="(resource, index) in resources" :key="resource.name">
          <div class="d-flex flex-column sm:flex-row sm:align-items-center justify-content-between gap-3 py-4">
            <div class="d-flex align-items-start gap-3 min-w-0">
              <span
                class="d-inline-flex align-items-center justify-content-center border flex-shrink-0"
                style="width: 2.5rem; height: 2.5rem"
                aria-hidden="true"
              >
                <component :is="resource.icon" :size="16" />
              </span>
              <div class="min-w-0">
                <p class="mb-1 fw-semibold">{{ resource.name }}</p>
                <div class="d-flex flex-wrap align-items-center gap-2 small fg-3">
                  <Badge variant="outline">{{ resource.type }}</Badge>
                  <span>{{ resource.size }}</span>
                  <span aria-hidden="true">·</span>
                  <span>{{ resource.version }}</span>
                  <span aria-hidden="true">·</span>
                  <span>Updated {{ resource.updated }}</span>
                </div>
              </div>
            </div>
            <Button type="button" variant="outline" class="align-self-start sm:align-self-center">
              <Download :size="16" aria-hidden="true" />
              Download
            </Button>
          </div>
          <Separator v-if="index < resources.length - 1" />
        </li>
      </ul>
    </div>
  </section>
</template>
