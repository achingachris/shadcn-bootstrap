<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, type Component } from "vue";
import { BookOpen, CreditCard, FolderPlus, Inbox, LayoutDashboard, Search, Settings, Sun, UserPlus, Users } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";

const groups: { heading: string; items: { title: string; icon: Component; shortcut?: string }[] }[] = [
  {
    heading: "Go to",
    items: [
      { title: "Dashboard", icon: LayoutDashboard, shortcut: "G D" },
      { title: "Inbox", icon: Inbox, shortcut: "G I" },
      { title: "Customers", icon: Users },
      { title: "Billing", icon: CreditCard, shortcut: "G B" },
      { title: "Settings", icon: Settings, shortcut: "G S" },
    ],
  },
  {
    heading: "Actions",
    items: [
      { title: "Invite a teammate", icon: UserPlus },
      { title: "Create a project", icon: FolderPlus },
      { title: "Toggle theme", icon: Sun },
    ],
  },
  {
    heading: "Docs",
    items: [
      { title: "Getting started", icon: BookOpen },
      { title: "Components", icon: BookOpen },
    ],
  },
];

const query = ref<string | number>("");
const visible = computed(() => {
  const needle = String(query.value).trim().toLowerCase();
  return groups
    .map((group) => ({ ...group, items: group.items.filter((item) => item.title.toLowerCase().includes(needle)) }))
    .filter((group) => group.items.length > 0);
});

// ⌘K / Ctrl K opens the palette, or closes it when it is open.
function onKey(event: KeyboardEvent) {
  if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
  event.preventDefault();
  const dialog = document.getElementById("command-menu");
  void import("bootstrap").then(({ Dialog: DialogApi }) => {
    const instance = DialogApi.getOrCreateInstance("#command-menu");
    if (dialog instanceof HTMLDialogElement && dialog.open) instance.hide();
    else instance.show();
  });
}

onMounted(() => document.addEventListener("keydown", onKey));
onBeforeUnmount(() => document.removeEventListener("keydown", onKey));
</script>

<template>
  <div class="d-flex min-vh-100 flex-column">
    <header class="d-flex align-items-center gap-3 border-bottom px-4" style="height: 3.5rem">
      <span class="fw-medium">Acme</span>
      <Dialog id="command-menu">
        <!-- type="button" because DialogTrigger only sets it on a <button> it renders itself. -->
        <DialogTrigger
          :as="Button"
          type="button"
          variant="outline"
          class="ms-auto justify-content-start gap-2 fw-normal"
          style="width: 16rem"
        >
          <Search />
          <span class="fg-3">Search</span>
          <Kbd class="ms-auto">⌘K</Kbd>
        </DialogTrigger>
        <CommandDialog title="Command palette" description="Search pages and actions.">
          <CommandInput v-model="query" placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty v-if="visible.length === 0">No matches.</CommandEmpty>
            <template v-for="(group, index) in visible" :key="group.heading">
              <CommandSeparator v-if="index > 0" />
              <CommandGroup :heading="group.heading">
                <CommandItem v-for="item in group.items" :key="item.title" data-bs-dismiss="dialog">
                  <component :is="item.icon" />
                  {{ item.title }}
                  <CommandShortcut v-if="item.shortcut">{{ item.shortcut }}</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </template>
          </CommandList>
        </CommandDialog>
      </Dialog>
    </header>
    <main class="d-flex flex-grow-1 flex-column gap-3 p-7">
      <h1 class="h3 mb-0">Dashboard</h1>
      <p class="fg-3 mb-0" style="max-width: 36rem">
        Press ⌘K, or Ctrl K. The list narrows as you type, and choosing a command closes the palette.
      </p>
    </main>
  </div>
</template>
