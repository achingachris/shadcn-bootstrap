<script setup lang="ts">
import { AlertTriangle, Info, Lightbulb, OctagonAlert } from "@lucide/vue";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Typography, TypographyMuted } from "@/components/ui/typography";

const callouts = [
  {
    key: "note",
    title: "Note",
    theme: "theme-info",
    icon: Info,
    body: "This section summarizes the default path. Skip it if you already finished the quickstart.",
  },
  {
    key: "tip",
    title: "Tip",
    theme: "theme-success",
    icon: Lightbulb,
    body: "Pin the preview beside the source file. Catching a missing label is faster than a full rebuild.",
  },
  {
    key: "warning",
    title: "Warning",
    theme: "theme-warning",
    icon: AlertTriangle,
    body: "Changing the token file rebuilds every theme. Confirm light and dark before you merge.",
  },
  {
    key: "danger",
    title: "Danger",
    theme: "theme-danger",
    icon: OctagonAlert,
    body: "Do not publish with a placeholder API key in the client bundle. Rotate any key that was committed.",
  },
] as const;
</script>

<template>
  <section class="px-7 py-11">
    <div class="mx-auto d-flex flex-column gap-5" style="max-width: 40rem">
      <header>
        <h1 class="h2 mb-2" style="letter-spacing: -0.03em">Callouts in running docs</h1>
        <TypographyMuted class="mb-0">
          Four tones, one structure: a title, a short body, and an icon that matches the severity.
        </TypographyMuted>
      </header>

      <Typography>
        <p>
          Place a callout where the reader is about to take an irreversible step, or where a side path
          would otherwise get buried in a paragraph. Keep the body to two sentences.
        </p>
      </Typography>

      <div class="d-flex flex-column gap-3">
        <Alert v-for="callout in callouts" :key="callout.key" :class="`d-flex gap-3 ${callout.theme}`">
          <component :is="callout.icon" :size="18" class="flex-shrink-0 mt-1" aria-hidden="true" />
          <div class="min-w-0">
            <AlertTitle>{{ callout.title }}</AlertTitle>
            <AlertDescription>{{ callout.body }}</AlertDescription>
          </div>
        </Alert>
      </div>
    </div>
  </section>
</template>
