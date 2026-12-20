<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { Sparkles } from "@lucide/vue";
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

const highlights = [
  ["Faster CSV exports", "Billing exports finish in under a minute for Team plans."],
  ["Quieter notifications", "Digest mode batches non-urgent alerts into one morning email."],
  ["Audit trail filters", "Filter by actor, resource, and date without leaving the log."],
];

const autoOpen = ref(false);
let timer: number | undefined;

// Open the popup once shortly after load, so the pattern shows; the button reopens it.
onMounted(() => {
  timer = window.setTimeout(() => {
    const el = document.getElementById("overlay-22-whats-new");
    if (!el) return;
    import("bootstrap").then(({ Dialog: BsDialog }) => {
      BsDialog.getOrCreateInstance(el).show();
      autoOpen.value = true;
    });
  }, 400);
});

onBeforeUnmount(() => window.clearTimeout(timer));
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 44rem">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-5">
        <div>
          <p class="fg-3 small mb-2">Home</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Welcome back</h1>
        </div>
        <Dialog id="overlay-22-whats-new">
          <DialogTrigger :as="Button" variant="outline">
            <Sparkles :size="15" aria-hidden="true" />
            What's new
          </DialogTrigger>
          <DialogContent style="width: min(100%, 28rem)">
            <DialogHeader>
              <div class="d-flex align-items-center gap-2 mb-1">
                <DialogTitle class="mb-0">What's new in 0.0.6</DialogTitle>
                <Badge variant="secondary">Mar 2026</Badge>
              </div>
              <DialogDescription>Three highlights from this release. Skim now or reopen anytime.</DialogDescription>
            </DialogHeader>
            <ol class="list-unstyled d-flex flex-column gap-3 mb-0">
              <li v-for="([title, body], index) in highlights" :key="title" class="d-flex gap-3 border-top pt-3">
                <span class="fg-3 small" style="width: 1.5rem; font-variant-numeric: tabular-nums">
                  {{ String(index + 1).padStart(2, "0") }}
                </span>
                <div>
                  <p class="mb-1 fw-medium">{{ title }}</p>
                  <p class="fg-3 small mb-0">{{ body }}</p>
                </div>
              </li>
            </ol>
            <DialogFooter>
              <DialogClose :as="Button" type="button">Got it</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <p class="fg-3 small mb-0">
        {{
          autoOpen
            ? "The popup opened once on load so you can see the pattern; use the button to reopen it."
            : "Opening release notes…"
        }}
      </p>
    </div>
  </main>
</template>
