<script setup lang="ts">
import { ref } from "vue";
import { Check, Copy, Link2, QrCode } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";

const link = "https://pay.acme.test/r/k7m2pq";

const amount = ref("120.00");
const memo = ref("Invoice March workshop");
const status = ref<"open" | "viewed" | "paid">("open");
const copied = ref(false);

const copy = async () => {
  try {
    await navigator.clipboard.writeText(link);
  } catch {
    // Demo only: clipboard may be blocked in the iframe.
  }
  copied.value = true;
  window.setTimeout(() => (copied.value = false), 1600);
};

const advance = () => {
  status.value = status.value === "open" ? "viewed" : status.value === "viewed" ? "paid" : "open";
};
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header>
      <p class="fg-3 small mb-1">Requests</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Ask for payment</h1>
    </header>

    <Card>
      <CardHeader>
        <div class="d-flex align-items-start justify-content-between gap-3">
          <div>
            <CardTitle>Shareable link</CardTitle>
            <CardDescription>Anyone with the link can pay this amount.</CardDescription>
          </div>
          <Badge variant="outline" :class="{ 'theme-success': status === 'paid', 'theme-warning': status === 'viewed' }">
            {{ status === "open" ? "Open" : status === "viewed" ? "Viewed" : "Paid" }}
          </Badge>
        </div>
      </CardHeader>
      <CardContent class="d-flex flex-column gap-4">
        <Field>
          <FieldLabel for="request-amount">Amount (USD)</FieldLabel>
          <Input id="request-amount" v-model="amount" inputmode="decimal" />
        </Field>
        <Field>
          <FieldLabel for="request-memo">Memo</FieldLabel>
          <Input id="request-memo" v-model="memo" />
        </Field>
        <Field>
          <FieldLabel for="request-link">Link</FieldLabel>
          <InputGroup>
            <InputGroupAddon>
              <Link2 :size="15" aria-hidden="true" />
            </InputGroupAddon>
            <Input id="request-link" readonly :model-value="link" class="font-monospace small" />
            <InputGroupAddon align="inline-end">
              <Button type="button" variant="ghost" size="sm" aria-label="Copy link" @click="copy">
                <Check v-if="copied" :size="14" aria-hidden="true" />
                <Copy v-else :size="14" aria-hidden="true" />
                {{ copied ? "Copied" : "Copy" }}
              </Button>
            </InputGroupAddon>
          </InputGroup>
        </Field>
      </CardContent>
      <CardFooter class="d-flex flex-wrap gap-2">
        <Button type="button" class="flex-grow-1">
          <QrCode :size="15" aria-hidden="true" />
          Show QR
        </Button>
        <Button type="button" variant="outline" class="flex-grow-1" @click="advance">Advance status</Button>
      </CardFooter>
    </Card>

    <p class="fg-3 small mb-0">
      Demo control: Advance status cycles Open, Viewed, and Paid so you can preview each state.
    </p>
  </main>
</template>
