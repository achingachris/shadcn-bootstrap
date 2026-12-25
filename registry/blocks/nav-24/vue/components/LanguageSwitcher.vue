<script setup lang="ts">
import { computed, ref } from "vue";
import { Globe } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const languages = [
  { id: "en", name: "English", code: "EN" },
  { id: "fr", name: "Français", code: "FR" },
  { id: "es", name: "Español", code: "ES" },
  { id: "de", name: "Deutsch", code: "DE" },
  { id: "sw", name: "Kiswahili", code: "SW" },
];

const current = ref<string | undefined>("en");
const language = computed(() => languages.find((item) => item.id === current.value) ?? languages[0]);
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
          :aria-label="`Language: ${language.name}`"
          data-bs-placement="bottom-end"
          data-bs-offset="0,8"
        >
          <Globe />
          {{ language.code }}
        </DropdownMenuTrigger>
        <DropdownMenuContent style="width: 14rem">
          <DropdownMenuRadioGroup v-model="current">
            <DropdownMenuRadioItem v-for="item in languages" :key="item.id" :value="item.id">
              <span class="d-flex flex-grow-1 align-items-center gap-2">
                {{ item.name }}
                <span class="ms-auto fg-3 fs-xs">{{ item.code }}</span>
              </span>
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
    <main class="p-7">
      <h1 class="h3 mb-2">{{ language.name }}</h1>
      <p class="fg-3 mb-0" style="max-width: 36rem">
        The button shows the code. The menu uses each language's own name, and the check follows the choice.
      </p>
    </main>
  </div>
</template>
