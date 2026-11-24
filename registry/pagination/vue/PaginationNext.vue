<script setup lang="ts">
import { buttonVariants } from "@/components/ui/button";
</script>

<template>
  <a aria-label="Go to next page" data-slot="pagination-link" :class="buttonVariants({ variant: 'ghost', size: 'default', class: 'pagination-next' })">
    <span class="d-none sm:d-block">Next</span>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  </a>
</template>
