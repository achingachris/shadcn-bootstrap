<script setup lang="ts">
import { ref } from "vue";
import { Copy, KeyRound } from "@lucide/vue";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type ApiKey = { id: string; name: string; prefix: string; created: string; lastUsed: string };

const seed: ApiKey[] = [
  { id: "1", name: "Production", prefix: "sb_live_8f3a", created: "Jan 12, 2026", lastUsed: "2 hours ago" },
  { id: "2", name: "CI pipeline", prefix: "sb_live_2c91", created: "Feb 3, 2026", lastUsed: "Yesterday" },
];

const keys = ref(seed);
const name = ref("");
const revealed = ref<string | null>(null);
const copied = ref(false);

function createKey() {
  const label = name.value.trim() || "Untitled key";
  const secret = `sb_live_${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 18)}`;
  keys.value = [
    {
      id: String(Date.now()),
      name: label,
      prefix: secret.slice(0, 14),
      created: "Just now",
      lastUsed: "Never",
    },
    ...keys.value,
  ];
  revealed.value = secret;
  name.value = "";
  copied.value = false;
}

function copy(secret: string) {
  void navigator.clipboard?.writeText(secret);
  copied.value = true;
}

function revoke(id: string) {
  keys.value = keys.value.filter((item) => item.id !== id);
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 48rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
      <div>
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">API keys</h1>
        <p class="fg-3 mb-0">Create keys for integrations. Secrets are shown once.</p>
      </div>
      <Dialog>
        <DialogTrigger :as="Button" type="button">
          <KeyRound :size="14" aria-hidden="true" />
          Create key
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create API key</DialogTitle>
            <DialogDescription>Give the key a name so you can revoke it later.</DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel for="key-name">Name</FieldLabel>
            <Input id="key-name" v-model="name" placeholder="Staging webhook" />
          </Field>
          <DialogFooter>
            <DialogClose :as="Button" type="button" variant="outline">Cancel</DialogClose>
            <DialogClose :as="Button" type="button" @click="createKey">Generate</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </header>

    <Alert v-if="revealed">
      <AlertTitle>Copy this key now</AlertTitle>
      <AlertDescription>
        You will not be able to see it again. Store it in your secrets manager.
      </AlertDescription>
      <div class="d-flex flex-wrap align-items-center gap-2 mt-3">
        <code class="small border px-3 py-2 font-monospace" style="border-radius: var(--radius)">{{ revealed }}</code>
        <Button type="button" size="sm" variant="outline" @click="copy(revealed)">
          <Copy :size="14" aria-hidden="true" />
          {{ copied ? "Copied" : "Copy" }}
        </Button>
        <Button type="button" size="sm" variant="ghost" @click="revealed = null">Dismiss</Button>
      </div>
    </Alert>

    <div class="border" style="border-radius: var(--radius)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Key</TableHead>
            <TableHead>Created</TableHead>
            <TableHead>Last used</TableHead>
            <TableHead class="text-end">{{ " " }}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="key in keys" :key="key.id">
            <TableCell class="small fw-medium">{{ key.name }}</TableCell>
            <TableCell>
              <Badge variant="outline" class="font-monospace">{{ key.prefix }}…</Badge>
            </TableCell>
            <TableCell class="small fg-3">{{ key.created }}</TableCell>
            <TableCell class="small fg-3">{{ key.lastUsed }}</TableCell>
            <TableCell class="text-end">
              <Button type="button" size="sm" variant="ghost" @click="revoke(key.id)">Revoke</Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  </main>
</template>
