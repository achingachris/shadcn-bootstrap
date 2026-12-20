<script setup lang="ts">
import { Check } from "@lucide/vue";

import { Button } from "@/components/ui/button";

const items = ["Unlimited projects", "Guests on a single project", "The Friday note", "SSO", "Weekday email"];
</script>

<template>
  <section class="px-7 py-11">
    <div class="d-flex flex-column lg:flex-row align-items-start justify-content-between gap-5 border-top border-bottom py-5">
      <div>
        <p class="fg-3 small mb-2">One plan</p>
        <p class="mb-1 fw-semibold" style="font-size: clamp(3rem, 6vw, 4.5rem); letter-spacing: -0.06em; line-height: 0.9">$12</p>
        <p class="fg-3 mb-4">per person, each month</p>
        <Button>Start a team</Button>
      </div>
      <ul class="d-flex flex-column gap-3 list-unstyled mb-0" style="min-width: min(100%, 22rem)">
        <li v-for="item in items" :key="item" class="d-flex align-items-center gap-2 border-bottom pb-3">
          <Check :size="16" aria-hidden="true" />
          {{ item }}
        </li>
      </ul>
    </div>
  </section>
</template>
