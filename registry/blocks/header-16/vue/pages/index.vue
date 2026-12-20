<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
</script>

<template>
  <div class="d-flex min-vh-100 flex-column">
    <header :class="`${$style.banner} border-bottom`">
      <div class="d-flex flex-column align-items-start gap-3 px-7 py-7" style="max-width: 44rem">
        <Badge variant="outline">Spring release</Badge>
        <h1 class="h2 mb-0">The spring release is ready</h1>
        <p class="fg-3 mb-0">
          A banner is shorter than a hero. It announces the page, then gets out of the way so the catalog can start.
        </p>
        <div class="d-flex flex-wrap gap-2">
          <Button class="gap-2">
            See what changed
            <ArrowRight />
          </Button>
          <Button variant="outline">Remind me later</Button>
        </div>
      </div>
    </header>
    <main class="d-flex flex-column gap-3 p-7">
      <h2 class="h4 mb-0">Catalog</h2>
      <p class="fg-3 mb-0" style="max-width: 36rem">
        The rest of the page is the thing the banner was introducing.
      </p>
      <div class="bg-1 rounded-7" style="min-height: 14rem" />
    </main>
  </div>
</template>

<style module>
@layer custom {
  .banner {
    background:
      radial-gradient(circle at 100% 0%, oklch(0.55 0.14 250 / 28%), transparent 42%),
      linear-gradient(180deg, var(--muted), transparent);
  }
}
</style>
