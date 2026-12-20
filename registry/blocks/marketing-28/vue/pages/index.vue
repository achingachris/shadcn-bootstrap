<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
</script>

<template>
  <section class="d-grid" style="grid-template-columns: 1fr">
    <div class="d-grid lg:grid-cols-2">
      <Image
        fluid
        src="/placeholder.svg"
        alt="A sample project with three open tasks"
        class="w-100 h-100 object-fit-cover bg-1"
        style="min-height: 18rem"
      />
      <div class="d-flex flex-column align-items-start justify-content-center gap-3 p-5" style="background: var(--muted)">
        <h2 class="mb-0" style="letter-spacing: -0.03em">See a project before you make one</h2>
        <p class="mb-0" style="max-width: 26rem">
          The sample is the redesign we use ourselves. Open it, click around, and leave when you have seen enough.
        </p>
        <Button>Open the sample</Button>
      </div>
    </div>
  </section>
</template>
