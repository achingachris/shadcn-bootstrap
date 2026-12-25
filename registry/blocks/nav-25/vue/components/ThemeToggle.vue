<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { Monitor, Moon, Sun } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const modes = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
] as const;

type Mode = (typeof modes)[number]["id"];

const mode = ref<Mode>("system");

onMounted(() => {
  const current = document.documentElement.getAttribute("data-bs-theme");
  if (current === "light" || current === "dark") mode.value = current;
});

function choose(next: string | undefined) {
  const value = (next ?? "system") as Mode;
  mode.value = value;
  const root = document.documentElement;
  if (value === "system") root.removeAttribute("data-bs-theme");
  else root.setAttribute("data-bs-theme", value);
}

const current = computed(() => modes.find((item) => item.id === mode.value) ?? modes[2]);
</script>

<template>
  <div class="d-flex min-vh-100 flex-column">
    <header class="d-flex align-items-center gap-3 border-bottom px-4" style="height: 3.5rem">
      <span class="fw-medium">Acme</span>
      <DropdownMenu class="ms-auto">
        <!-- type="button" because DropdownMenuTrigger only sets it on a <button> it renders itself. -->
        <DropdownMenuTrigger
          :as="Button"
          type="button"
          variant="outline"
          size="sm"
          class="gap-2"
          :aria-label="`Theme: ${current.label}`"
          data-bs-placement="bottom-end"
          data-bs-offset="0,8"
        >
          <component :is="current.icon" />
          {{ current.label }}
        </DropdownMenuTrigger>
        <DropdownMenuContent style="width: 12rem">
          <DropdownMenuRadioGroup :model-value="mode" @update:model-value="choose">
            <DropdownMenuRadioItem v-for="item in modes" :key="item.id" :value="item.id">
              <component :is="item.icon" />
              {{ item.label }}
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
    <main class="d-flex flex-column gap-3 p-7">
      <h1 class="h3 mb-0">Theme</h1>
      <p class="fg-3 mb-0" style="max-width: 36rem">
        Light and dark set the page. System follows the device. The sample card uses the same tokens as the rest of the UI.
      </p>
      <div class="rounded-6 border p-4" style="max-width: 24rem">
        <h2 class="h6">Sample card</h2>
        <p class="fg-3 mb-0">Borders, text, and the surface all follow the choice.</p>
      </div>
    </main>
  </div>
</template>
