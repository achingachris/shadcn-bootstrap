<script setup lang="ts">
import { ref } from "vue";
import { RefreshCw } from "@lucide/vue";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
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

const visible = ref(true);
const reloaded = ref(false);

function reload() {
  reloaded.value = true;
  visible.value = false;
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-4" style="max-width: 42rem">
    <header>
      <p class="fg-3 small mb-1">Releases</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Update available</h1>
      <p class="fg-3 mb-0">Offer a reload path and a short list of what changed.</p>
    </header>

    <Alert v-if="visible">
      <AlertTitle class="d-flex align-items-center gap-2">
        <RefreshCw :size="16" aria-hidden="true" />
        Version 0.0.6 is ready
      </AlertTitle>
      <AlertDescription>
        Reload to pick up performance fixes and the new print styles. Unsaved drafts stay in local storage.
      </AlertDescription>
      <div class="d-flex flex-wrap gap-2 mt-3">
        <Button type="button" size="sm" @click="reload">Reload now</Button>
        <Dialog>
          <DialogTrigger :as="Button" type="button" size="sm" variant="outline">Release notes</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>0.0.6 release notes</DialogTitle>
              <DialogDescription>Shipped to all workspaces on this channel.</DialogDescription>
            </DialogHeader>
            <ul class="mb-0 ps-4">
              <li>Faster first paint on dashboard shells</li>
              <li>Print styles for document views</li>
              <li>Accessibility contrast presets</li>
            </ul>
            <DialogFooter>
              <DialogClose :as="Button" type="button" variant="outline">Close</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Button type="button" size="sm" variant="ghost" @click="visible = false">Later</Button>
      </div>
    </Alert>

    <section class="border rounded-4 p-4">
      <h2 class="h5 mb-2">Workspace</h2>
      <p class="fg-3 small mb-0" role="status">
        {{
          reloaded
            ? "App reloaded onto 0.0.6."
            : visible
              ? "You are still on the previous build."
              : "Update dismissed for this session."
        }}
      </p>
      <Button v-if="!visible" type="button" class="mt-3" variant="outline" size="sm" @click="visible = true">
        Show banner again
      </Button>
    </section>
  </main>
</template>
