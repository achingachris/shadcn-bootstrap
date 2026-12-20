<script setup lang="ts">
import { ShieldCheck } from "@lucide/vue";

const marks = [
  ["SOC 2 Type II", "Reviewed every year"],
  ["ISO 27001", "The security program"],
  ["GDPR", "You pick the region"],
  ["SSO", "SAML and OIDC"],
];
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="mb-2" style="letter-spacing: -0.03em">The reviews we keep current</h2>
    <p class="fg-3 mb-4" style="max-width: 32rem">
      Each mark is a practice, not a sticker. The line under the name is the part a buyer can use.
    </p>
    <ul class="d-flex flex-wrap gap-4 md:gap-5 list-unstyled mb-0">
      <li v-for="[name, detail] in marks" :key="name" class="d-flex align-items-start gap-2" style="min-width: 12rem">
        <ShieldCheck :size="18" class="mt-1 flex-shrink-0" aria-hidden="true" />
        <span>
          <span class="d-block fw-medium">{{ name }}</span>
          <span class="d-block fg-3 small">{{ detail }}</span>
        </span>
      </li>
    </ul>
  </section>
</template>
