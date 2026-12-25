<script setup lang="ts">
import { computed, ref } from "vue";
import { Building2, CreditCard, Plus, Trash2 } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";

const methods = [
  {
    id: "bank",
    kind: "bank" as const,
    title: "Harbor Bank checking",
    detail: "ACH ···4412",
  },
  {
    id: "visa",
    kind: "card" as const,
    title: "Visa Business",
    detail: "Expires 08/28 ···9021",
  },
  {
    id: "amex",
    kind: "card" as const,
    title: "Amex Corporate",
    detail: "Expires 01/27 ···1005",
  },
];

const defaultId = ref("bank");
const removed = ref<string[]>([]);

const visible = computed(() => methods.filter((m) => !removed.value.includes(m.id)));

function remove(id: string) {
  removed.value = [...removed.value, id];
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Billing</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Payment methods</h1>
      </div>
      <Button type="button" size="sm">
        <Plus :size="14" aria-hidden="true" />
        Add method
      </Button>
    </header>

    <p class="fg-3 mb-0">Choose a default for payouts and subscription renewals.</p>

    <div v-if="visible.length === 0" class="border-top pt-5">
      <h2 class="h5 mb-2">No methods on file</h2>
      <p class="fg-3 mb-3">Add a bank account or card to continue.</p>
      <Button type="button" @click="removed = []">Restore demo methods</Button>
    </div>
    <RadioGroup v-else v-model="defaultId" aria-label="Default payment method">
      <ul class="list-unstyled mb-0 d-flex flex-column gap-3">
        <li v-for="method in visible" :key="method.id" class="border rounded-3 p-3">
          <div class="d-flex align-items-start gap-3">
            <div class="radio-group-item pt-1">
              <RadioGroupItem :value="method.id" :id="`method-${method.id}`" />
            </div>
            <Label :for="`method-${method.id}`" class="flex-grow-1 mb-0" style="cursor: pointer">
              <span class="d-flex align-items-center gap-2 mb-1">
                <component :is="method.kind === 'bank' ? Building2 : CreditCard" :size="15" aria-hidden="true" />
                <span class="fw-medium">{{ method.title }}</span>
                <Badge v-if="defaultId === method.id" variant="secondary">Default</Badge>
              </span>
              <span class="fg-3 small d-block">{{ method.detail }}</span>
            </Label>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              :aria-label="`Remove ${method.title}`"
              :disabled="defaultId === method.id"
              @click="remove(method.id)"
            >
              <Trash2 :size="14" aria-hidden="true" />
            </Button>
          </div>
        </li>
      </ul>
    </RadioGroup>

    <Separator />
    <p class="fg-3 small mb-0">The default method cannot be removed until another one is selected.</p>
  </main>
</template>
