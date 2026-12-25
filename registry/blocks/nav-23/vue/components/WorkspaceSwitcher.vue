<script setup lang="ts">
import { computed, ref } from "vue";
import { ChevronsUpDown, Plus } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const workspaces = [
  { id: "acme", name: "Acme", plan: "Pro" },
  { id: "northwind", name: "Northwind", plan: "Free" },
  { id: "globex", name: "Globex", plan: "Enterprise" },
];

const current = ref<string | undefined>(workspaces[0].id);
const workspace = computed(() => workspaces.find((item) => item.id === current.value) ?? workspaces[0]);
</script>

<template>
  <div class="d-flex min-vh-100 flex-column">
    <header class="d-flex align-items-center gap-3 border-bottom px-4" style="height: 3.5rem">
      <DropdownMenu>
        <!-- type="button" because DropdownMenuTrigger only sets it on a <button> it renders itself. -->
        <DropdownMenuTrigger
          :as="Button"
          type="button"
          variant="ghost"
          class="gap-2 px-2"
          data-bs-placement="bottom-start"
          data-bs-offset="0,8"
        >
          <span
            class="d-flex align-items-center justify-content-center rounded-4 fw-medium"
            style="width: 1.5rem; height: 1.5rem; background: var(--muted)"
          >{{ workspace.name.slice(0, 1) }}</span>
          {{ workspace.name }}
          <ChevronsUpDown />
        </DropdownMenuTrigger>
        <DropdownMenuContent style="width: 16rem">
          <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup v-model="current">
            <DropdownMenuRadioItem v-for="item in workspaces" :key="item.id" :value="item.id">
              <span class="d-flex flex-column align-items-start">
                <span>{{ item.name }}</span>
                <span class="fg-3 fs-xs">{{ item.plan }}</span>
              </span>
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Plus />
            Create workspace
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
    <main class="p-7">
      <h1 class="h3 mb-2">{{ workspace.name }}</h1>
      <p class="fg-3 mb-0" style="max-width: 36rem">
        The check marks the workspace you are in. Creating one is a separate action under the list.
      </p>
    </main>
  </div>
</template>
