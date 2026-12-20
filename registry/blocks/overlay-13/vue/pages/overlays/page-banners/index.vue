<script setup lang="ts">
import { computed, ref } from "vue";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "@lucide/vue";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

type Banner = "info" | "success" | "warning" | "error";

const copy: Record<Banner, { title: string; body: string; icon: typeof Info }> = {
  info: {
    title: "Scheduled maintenance",
    body: "Exports pause Saturday 02:00 to 04:00 UTC. Reads stay available.",
    icon: Info,
  },
  success: {
    title: "Workspace verified",
    body: "Billing email confirmed. Invoices now go to finance@northwind.co.",
    icon: CircleCheck,
  },
  warning: {
    title: "Storage nearing the plan limit",
    body: "You are using 46 GB of 50 GB. Free space or upgrade before uploads fail.",
    icon: TriangleAlert,
  },
  error: {
    title: "Payment failed",
    body: "We could not charge the card on file. Update payment to keep Team seats active.",
    icon: CircleAlert,
  },
};

const kinds = Object.keys(copy) as Banner[];
const stats = ["Active seats", "Open invoices", "Avg. response"];

const visible = ref<Record<Banner, boolean>>({
  info: true,
  success: true,
  warning: true,
  error: true,
});
const anyVisible = computed(() => Object.values(visible.value).some(Boolean));

function dismiss(kind: Banner) {
  visible.value = { ...visible.value, [kind]: false };
}

function showAll() {
  visible.value = { info: true, success: true, warning: true, error: true };
}
</script>

<template>
  <main class="min-vh-100">
    <div class="d-flex flex-column gap-2 px-7 pt-4">
      <template v-for="kind in kinds" :key="kind">
        <Alert
          v-if="visible[kind]"
          :variant="kind === 'error' ? 'destructive' : 'default'"
          :class="[$style.banner, $style[kind], 'position-relative pe-11']"
        >
          <component :is="copy[kind].icon" aria-hidden="true" />
          <AlertTitle>{{ copy[kind].title }}</AlertTitle>
          <AlertDescription>{{ copy[kind].body }}</AlertDescription>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            class="position-absolute top-50 end-0 translate-middle-y me-2"
            :aria-label="`Dismiss ${copy[kind].title}`"
            @click="dismiss(kind)"
          >
            <X :size="14" aria-hidden="true" />
          </Button>
        </Alert>
      </template>
    </div>

    <div class="px-7 py-8">
      <div class="mx-auto" style="max-width: 56rem">
        <p class="fg-3 small mb-2">Dashboard</p>
        <h1 class="h3 mb-5" style="letter-spacing: -0.03em">Northwind overview</h1>
        <Row :gutter="4">
          <Col v-for="label in stats" :key="label" :span="12" :md="4">
            <div class="border-top pt-3">
              <p class="fg-3 small mb-1">{{ label }}</p>
              <p class="h4 mb-0" style="letter-spacing: -0.03em">
                {{ label === "Active seats" ? "38" : label === "Open invoices" ? "4" : "2h" }}
              </p>
            </div>
          </Col>
        </Row>
        <Button v-if="!anyVisible" class="mt-6" variant="outline" @click="showAll">Show banners again</Button>
      </div>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .banner {
    border-inline-start-width: 3px;
    border-inline-start-style: solid;
  }

  .info {
    border-inline-start-color: var(--chart-2);
  }

  .success {
    border-inline-start-color: var(--chart-1);
  }

  .warning {
    border-inline-start-color: var(--chart-4);
  }

  .error {
    border-inline-start-color: var(--destructive);
  }
}
</style>
