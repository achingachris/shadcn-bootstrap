<script setup lang="ts">
import { ref } from "vue";
import { ChevronDown } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const showPreview = ref(true);
const showComments = ref(true);
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 44rem">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-5">
        <div>
          <p class="fg-3 small mb-2">Docs · Spec</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Checkout redesign</h1>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger :as="Button" variant="outline" data-bs-placement="bottom-end">
            File<ChevronDown :size="15" aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent style="width: 14rem">
            <DropdownMenuLabel>Document</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem>New<DropdownMenuShortcut>⌘N</DropdownMenuShortcut></DropdownMenuItem>
              <DropdownMenuItem>Open…<DropdownMenuShortcut>⌘O</DropdownMenuShortcut></DropdownMenuItem>
              <DropdownMenuItem>Save<DropdownMenuShortcut>⌘S</DropdownMenuShortcut></DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>View</DropdownMenuLabel>
            <DropdownMenuCheckboxItem v-model="showPreview">Preview pane</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem v-model="showComments">Comments</DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Copy link</DropdownMenuItem>
                <DropdownMenuItem>Invite people</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Export PDF</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">Move to trash</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <article class="border rounded-3 p-5">
        <p class="mb-3">Reduce friction between cart and paid plan without hiding tax or renewal terms.</p>
        <p class="fg-3 mb-0">
          Preview pane: {{ showPreview ? "on" : "off" }} · Comments: {{ showComments ? "on" : "off" }}
        </p>
      </article>
    </div>
  </main>
</template>
