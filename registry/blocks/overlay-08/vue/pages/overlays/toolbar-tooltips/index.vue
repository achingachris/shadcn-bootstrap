<script setup lang="ts">
import { Bold, Italic, Link2, List, Redo2, Undo2 } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const actions = [
  { label: "Undo", shortcut: "⌘Z", icon: Undo2 },
  { label: "Redo", shortcut: "⇧⌘Z", icon: Redo2 },
  { label: "Bold", shortcut: "⌘B", icon: Bold },
  { label: "Italic", shortcut: "⌘I", icon: Italic },
  { label: "Link", shortcut: "⌘K", icon: Link2 },
  { label: "List", shortcut: "⇧⌘8", icon: List },
] as const;
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 40rem">
      <p class="fg-3 small mb-2">Editor · Spec</p>
      <h1 class="h3 mb-4" style="letter-spacing: -0.03em">Product brief</h1>

      <TooltipProvider>
        <div class="border rounded-3 mb-4">
          <div class="d-flex flex-wrap align-items-center gap-2 border-bottom px-3 py-2">
            <ButtonGroup>
              <Tooltip v-for="action in actions" :key="action.label">
                <TooltipTrigger :as="Button" size="icon-sm" variant="ghost" :aria-label="action.label">
                  <component :is="action.icon" :size="15" aria-hidden="true" />
                </TooltipTrigger>
                <TooltipContent side="bottom">{{ action.label }} {{ action.shortcut }}</TooltipContent>
              </Tooltip>
            </ButtonGroup>
            <span class="fg-3 small ms-auto d-none md:d-inline">Hover or focus a control for its shortcut</span>
          </div>
          <div class="p-5" style="min-height: 14rem">
            <p class="mb-3">Customers need a clearer path from trial to paid Team plan.</p>
            <p class="fg-3 mb-0">
              Keep the toolbar quiet. Shortcuts live in tooltips so the canvas stays readable.
            </p>
          </div>
        </div>
      </TooltipProvider>

      <p class="small fg-3 mb-0">
        Example shortcut chip:
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>B</Kbd>
        </KbdGroup>
      </p>
    </div>
  </main>
</template>
