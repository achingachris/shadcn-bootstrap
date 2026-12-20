<script setup lang="ts">
import { computed, ref } from "vue";
import { Delete, UserRound } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "back"] as const;

const recipients = [
  { id: "ada", name: "Ada Okonkwo", handle: "@ada" },
  { id: "noah", name: "Noah Kim", handle: "@noah" },
  { id: "priya", name: "Priya Nair", handle: "@priya" },
];

function formatAmount(raw: string) {
  if (!raw || raw === ".") return "0.00";
  const num = Number(raw);
  if (Number.isNaN(num)) return "0.00";
  return num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const mode = ref("send");
const amount = ref("0");
const recipient = ref(recipients[0].id);
const note = ref("");

function next(prev: string, key: (typeof keys)[number]) {
  if (key === "back") {
    if (prev.length <= 1) return "0";
    return prev.slice(0, -1);
  }
  if (key === ".") {
    if (prev.includes(".")) return prev;
    return `${prev}.`;
  }
  // Digits only past this point ("." and "back" already returned).
  if (prev === "0") return key;
  const [whole, frac] = prev.split(".");
  if (frac !== undefined && frac.length >= 2) return prev;
  if (whole.length >= 6 && frac === undefined) return prev;
  return `${prev}${key}`;
}

const press = (key: (typeof keys)[number]) => {
  amount.value = next(amount.value, key);
};

const selected = computed(() => recipients.find((r) => r.id === recipient.value) ?? recipients[0]);
const canSubmit = computed(() => Number(amount.value) > 0);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 24rem">
    <header class="text-center">
      <p class="fg-3 small mb-1">Transfer</p>
      <h1 class="h3 mb-0" style="letter-spacing: -0.04em">Move money</h1>
    </header>

    <Tabs v-model="mode">
      <TabsList class="w-100" variant="line">
        <TabsTrigger value="send" class="flex-grow-1">Send</TabsTrigger>
        <TabsTrigger value="receive" class="flex-grow-1">Receive</TabsTrigger>
      </TabsList>

      <TabsContent value="send" class="pt-4">
        <p class="visually-hidden">Send money to a contact</p>
      </TabsContent>
      <TabsContent value="receive" class="pt-4">
        <p class="visually-hidden">Request money from a contact</p>
      </TabsContent>
    </Tabs>

    <div class="text-center py-2">
      <p id="amount-label" class="fg-3 small mb-1">Amount (USD)</p>
      <p
        class="mb-0 fw-semibold"
        aria-labelledby="amount-label"
        style="
          font-size: clamp(2.5rem, 8vw, 3.25rem);
          letter-spacing: -0.05em;
          font-variant-numeric: tabular-nums;
          line-height: 1;
        "
      >
        ${{ formatAmount(amount) }}
      </p>
    </div>

    <div class="d-flex flex-column gap-2" role="listbox" aria-label="Recipient">
      <button
        v-for="person in recipients"
        :key="person.id"
        type="button"
        role="option"
        :aria-selected="person.id === recipient"
        class="btn btn-outline d-flex align-items-center gap-3 text-start w-100"
        :style="
          person.id === recipient
            ? { borderColor: 'var(--foreground)', background: 'color-mix(in oklch, var(--foreground) 4%, transparent)' }
            : undefined
        "
        @click="recipient = person.id"
      >
        <Avatar size="sm">
          <AvatarFallback>{{ person.name.slice(0, 1) }}</AvatarFallback>
        </Avatar>
        <span class="flex-grow-1 min-w-0">
          <span class="fw-medium d-block text-truncate">{{ person.name }}</span>
          <span class="fg-3 small">{{ person.handle }}</span>
        </span>
        <UserRound v-if="person.id === recipient" :size="14" aria-hidden="true" />
      </button>
    </div>

    <Field>
      <FieldLabel for="transfer-note">Note</FieldLabel>
      <Input id="transfer-note" v-model="note" placeholder="Optional message" />
    </Field>

    <div class="d-grid grid-cols-3 gap-2" role="group" aria-label="Amount keypad">
      <Button
        v-for="key in keys"
        :key="key"
        type="button"
        variant="outline"
        class="justify-content-center"
        style="min-height: 3rem"
        :aria-label="key === 'back' ? 'Delete' : key === '.' ? 'Decimal' : key"
        @click="press(key)"
      >
        <Delete v-if="key === 'back'" :size="16" aria-hidden="true" />
        <template v-else>{{ key }}</template>
      </Button>
    </div>

    <Button type="button" size="lg" class="w-100" :disabled="!canSubmit">
      {{
        mode === "receive"
          ? `Request $${formatAmount(amount)} from ${selected.name}`
          : `Send $${formatAmount(amount)} to ${selected.name}`
      }}
    </Button>
  </main>
</template>
