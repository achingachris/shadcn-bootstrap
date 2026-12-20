<script setup lang="ts">
import { Button } from "@/components/ui/button";
</script>

<template>
  <section class="d-flex flex-column lg:flex-row align-items-start justify-content-between gap-4 px-7 py-11 border-top border-bottom">
    <div style="max-width: 28rem">
      <h2 class="h3 mb-2">Bring the team when the first project is real</h2>
      <p class="mb-0">Starter is free for three people. The team plan is twelve dollars a person, and guests stay on one project.</p>
    </div>
    <div class="d-flex flex-wrap gap-2">
      <Button>Start a team</Button>
      <Button variant="outline">Read the docs</Button>
    </div>
  </section>
</template>
