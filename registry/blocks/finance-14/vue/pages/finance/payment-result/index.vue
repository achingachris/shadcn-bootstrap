<script setup lang="ts">
import { ref } from "vue";
import { CheckCircle2, CircleAlert, RefreshCw } from "@lucide/vue";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).

type Outcome = "success" | "failure";

const outcome = ref<Outcome>("success");
const retrying = ref(false);

function retry() {
  retrying.value = true;
  window.setTimeout(() => {
    retrying.value = false;
    outcome.value = "success";
  }, 900);
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-4 md:p-7">
    <section class="w-100 d-flex flex-column gap-4" style="max-width: 26rem">
      <div class="d-flex flex-wrap gap-2" role="group" aria-label="Preview outcome">
        <Button
          type="button"
          size="sm"
          :variant="outcome === 'success' ? 'secondary' : 'outline'"
          @click="outcome = 'success'"
        >
          Success
        </Button>
        <Button
          type="button"
          size="sm"
          :variant="outcome === 'failure' ? 'secondary' : 'outline'"
          @click="outcome = 'failure'"
        >
          Failure
        </Button>
      </div>

      <div v-if="outcome === 'success'" class="text-center d-flex flex-column align-items-center gap-3 py-4">
        <CheckCircle2 :size="40" class="fg-success" aria-hidden="true" />
        <div>
          <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Payment received</h1>
          <p class="fg-3 mb-0">
            $248.00 charged to Visa ···9021. A receipt is on its way to billing@northwind.test.
          </p>
        </div>
        <p class="fw-semibold mb-0" style="font-variant-numeric: tabular-nums">Ref TX-9910-44</p>
        <div class="d-flex flex-wrap justify-content-center gap-2 pt-2">
          <Button as="a" href="#">Back to invoices</Button>
          <Button type="button" variant="outline">Download receipt</Button>
        </div>
      </div>

      <div v-else class="d-flex flex-column gap-4 py-2">
        <div class="text-center d-flex flex-column align-items-center gap-3">
          <CircleAlert :size="40" class="fg-danger" aria-hidden="true" />
          <div>
            <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Payment failed</h1>
            <p class="fg-3 mb-0">
              The bank declined this charge. No funds were taken. You can retry with the same card or pick another
              method.
            </p>
          </div>
        </div>

        <Alert variant="destructive">
          <AlertTitle>Decline code 05</AlertTitle>
          <AlertDescription>Do not honor. Ask the cardholder to contact their issuer, or try again.</AlertDescription>
        </Alert>

        <div class="d-flex flex-wrap gap-2">
          <Button type="button" :disabled="retrying" @click="retry">
            <RefreshCw :size="14" aria-hidden="true" />
            {{ retrying ? "Retrying…" : "Retry payment" }}
          </Button>
          <Button type="button" variant="outline">Change method</Button>
        </div>
      </div>
    </section>
  </main>
</template>
