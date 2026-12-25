<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, type ComponentPublicInstance } from "vue";
import { Check, Copy, Link2 } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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

const people = [
  { id: "1", name: "Mei Lin", initials: "ML" },
  { id: "2", name: "Samir Rahman", initials: "SR" },
  { id: "3", name: "Jon Park", initials: "JP" },
  { id: "4", name: "Amina Kariuki", initials: "AK" },
];

const link = "https://app.example.com/invite/northwind-q3";

const selected = ref<string[]>(["1"]);
const copied = ref(false);
const query = ref("");
const content = ref<ComponentPublicInstance | null>(null);

const filtered = computed(() =>
  people.filter((p) => !query.value || p.name.toLowerCase().includes(query.value.toLowerCase())),
);

function toggle(id: string, checked: boolean | undefined) {
  selected.value = checked ? [...selected.value, id] : selected.value.filter((x) => x !== id);
}

async function copy() {
  try {
    await navigator.clipboard.writeText(link);
  } catch {
    // demo fallback
  }
  copied.value = true;
  window.setTimeout(() => (copied.value = false), 1500);
}

// Bootstrap's Dialog plugin opens and closes the dialog, so there is no `open` prop: open it once
// mounted, so the block shows the dialog as React's does.
let canceled = false;
onMounted(() => {
  import("bootstrap").then(({ Dialog: BootstrapDialog }) => {
    const el = content.value?.$el as HTMLDialogElement | undefined;
    if (!canceled && el && !el.open) {
      void BootstrapDialog.getOrCreateInstance(el).show();
    }
  });
});
onBeforeUnmount(() => {
  canceled = true;
});
</script>

<template>
  <main class="p-4 md:p-7 d-flex justify-content-center">
    <Dialog>
      <DialogTrigger :as="Button" type="button">Share project</DialogTrigger>
      <DialogContent ref="content" style="width: min(100%, 28rem)">
        <DialogHeader>
          <DialogTitle>Share and invite</DialogTitle>
          <DialogDescription>Copy a link or pick people to invite.</DialogDescription>
        </DialogHeader>

        <div class="d-flex flex-column gap-4">
          <Field>
            <FieldLabel for="share-link">Invite link</FieldLabel>
            <div class="d-flex gap-2">
              <div class="position-relative flex-grow-1">
                <Link2 :size="14" class="position-absolute top-50 translate-middle-y ms-3 fg-3" aria-hidden="true" />
                <Input id="share-link" readonly :model-value="link" style="padding-inline-start: 2.25rem" />
              </div>
              <Button type="button" variant="outline" @click="copy">
                <Check v-if="copied" :size="14" aria-hidden="true" />
                <Copy v-else :size="14" aria-hidden="true" />
                {{ copied ? "Copied" : "Copy" }}
              </Button>
            </div>
          </Field>

          <Field>
            <FieldLabel for="people-filter">People</FieldLabel>
            <Input id="people-filter" v-model="query" placeholder="Filter by name" class="mb-2" />
            <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius); max-height: 12rem; overflow: auto">
              <li v-for="p in filtered" :key="p.id" class="border-bottom px-3 py-2">
                <label class="d-flex align-items-center gap-3 mb-0" style="cursor: pointer">
                  <Checkbox
                    :model-value="selected.includes(p.id)"
                    :aria-label="`Invite ${p.name}`"
                    @update:model-value="(checked) => toggle(p.id, checked)"
                  />
                  <Avatar><AvatarFallback>{{ p.initials }}</AvatarFallback></Avatar>
                  <span>{{ p.name }}</span>
                </label>
              </li>
            </ul>
          </Field>
        </div>

        <DialogFooter>
          <DialogClose :as="Button" type="button" variant="outline">Cancel</DialogClose>
          <Button type="button" :disabled="selected.length === 0">Invite {{ selected.length }}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </main>
</template>
