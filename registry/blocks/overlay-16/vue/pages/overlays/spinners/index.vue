<script setup lang="ts">
import { ref, watch } from "vue";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Spinner } from "@/components/ui/spinner";

const saving = ref(false);
const sectionLoading = ref(true);
const pageLoading = ref(false);

// Each loading state clears itself after a moment; the watcher's cleanup cancels a pending timer.
watch(
  sectionLoading,
  (value, _old, onCleanup) => {
    if (!value) return;
    const timer = setTimeout(() => (sectionLoading.value = false), 1800);
    onCleanup(() => clearTimeout(timer));
  },
  { immediate: true },
);

watch(pageLoading, (value, _old, onCleanup) => {
  if (!value) return;
  const timer = setTimeout(() => (pageLoading.value = false), 1600);
  onCleanup(() => clearTimeout(timer));
});

function startExport() {
  saving.value = true;
  window.setTimeout(() => (saving.value = false), 1400);
}
</script>

<template>
  <main class="min-vh-100 px-7 py-9 position-relative">
    <div class="mx-auto" style="max-width: 48rem">
      <p class="fg-3 small mb-2">Reports · Export</p>
      <h1 class="h3 mb-5" style="letter-spacing: -0.03em">Usage export</h1>

      <Row :gutter="4">
        <Col :span="12" :md="5">
          <Card>
            <CardHeader>
              <CardTitle>Queue export</CardTitle>
              <CardDescription>Button spinner while the job is accepted.</CardDescription>
            </CardHeader>
            <CardContent class="d-flex flex-column gap-3">
              <Button :disabled="saving" @click="startExport">
                <Spinner v-if="saving" class="me-1" />
                {{ saving ? "Queuing…" : "Start export" }}
              </Button>
              <Button variant="outline" @click="sectionLoading = true">Reload section</Button>
              <Button variant="ghost" @click="pageLoading = true">Full-page refresh</Button>
            </CardContent>
          </Card>
        </Col>
        <Col :span="12" :md="7">
          <div :class="['border rounded-3 p-4', $style.sectionLoading]">
            <div v-if="sectionLoading" :class="$style.sectionSpinner" role="status" aria-live="polite">
              <div class="d-flex flex-column align-items-center gap-2">
                <Spinner />
                <span class="small fg-3">Loading chart…</span>
              </div>
            </div>
            <template v-else>
              <p class="small fw-medium mb-2">Last 7 days</p>
              <p class="h2 mb-1" style="letter-spacing: -0.04em">12,480</p>
              <p class="fg-3 small mb-0">API calls · ready to export</p>
            </template>
          </div>
        </Col>
      </Row>
    </div>

    <div v-if="pageLoading" :class="$style.pageOverlay" role="alert" aria-live="assertive">
      <div class="d-flex flex-column align-items-center gap-3 border rounded-3 bg-body p-5">
        <Spinner />
        <p class="mb-0 small">Refreshing report…</p>
      </div>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .sectionLoading {
    position: relative;
    min-height: 10rem;
  }

  .sectionSpinner {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    background: color-mix(in oklch, var(--background) 72%, transparent);
  }

  .pageOverlay {
    position: fixed;
    inset: 0;
    z-index: 1040;
    display: grid;
    place-items: center;
    background: color-mix(in oklch, var(--background) 70%, transparent);
  }

  @media (prefers-reduced-motion: reduce) {
    .pageOverlay :global(.spinner-rotate),
    .sectionSpinner :global(.spinner-rotate) {
      animation: none;
    }
  }
}
</style>
