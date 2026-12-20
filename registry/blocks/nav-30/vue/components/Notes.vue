<script setup lang="ts">
import { ref } from "vue";
import { FileText, Plus, UserPlus } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const starters = ["Ship the navbar", "Review the sidebar"];

const notes = ref([...starters]);

function add(title: string) {
  notes.value = [title, ...notes.value];
}
</script>

<template>
  <div class="d-flex min-vh-100 flex-column gap-4 p-7">
    <div>
      <h1 class="h3 mb-2">Notes</h1>
      <p class="fg-3 mb-0" style="max-width: 36rem">
        The button stays at the corner. It opens the things you can create from here.
      </p>
    </div>
    <ul class="list-unstyled d-grid gap-2 mb-0" style="max-width: 28rem">
      <li v-for="(note, index) in notes" :key="`${note}-${index}`" class="rounded-6 border px-4 py-3">{{ note }}</li>
    </ul>
    <div class="position-fixed end-0 bottom-0 m-4 z-3">
      <DropdownMenu>
        <!-- type="button" because DropdownMenuTrigger only sets it on a <button> it renders itself. -->
        <DropdownMenuTrigger
          :as="Button"
          type="button"
          size="icon-lg"
          class="rounded-circle shadow-sm"
          aria-label="Create"
          data-bs-placement="top-end"
          data-bs-offset="0,8"
        >
          <Plus />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem @click="add('New note')">
            <FileText />
            New note
          </DropdownMenuItem>
          <DropdownMenuItem @click="add('Invite a teammate')">
            <UserPlus />
            Invite a teammate
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  </div>
</template>
