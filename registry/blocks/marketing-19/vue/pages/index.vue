<script setup lang="ts">
import type { CSSProperties } from "vue";
import { Check } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

const plans = [
  { name: "Starter", price: "$0", note: "A first project", items: ["3 people", "1 project", "The Friday note"], cta: "Start free", featured: false },
  { name: "Team", price: "$12", note: "per person, each month", items: ["Unlimited projects", "Guests", "SSO", "The review"], cta: "Start a team", featured: true },
  { name: "Company", price: "Let's talk", note: "Several teams", items: ["A shared directory", "Region choice", "A security review", "Invoicing"], cta: "Contact sales", featured: false },
];

const featuredCard: CSSProperties = { background: "var(--foreground)", color: "var(--background)", borderRadius: "calc(var(--radius) + 6px)" };
const plainCard: CSSProperties = { border: "1px solid var(--border)", borderRadius: "calc(var(--radius) + 6px)" };

// The featured card is dark, so its button swaps to the page colors.
const featuredButton: CSSProperties = {
  "--bs-btn-color": "var(--foreground)",
  "--bs-btn-bg": "var(--background)",
  "--bs-btn-border-color": "var(--background)",
  "--bs-btn-hover-color": "var(--foreground)",
  "--bs-btn-hover-bg": "var(--background)",
  "--bs-btn-hover-border-color": "var(--background)",
};
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="mb-5" style="letter-spacing: -0.03em">Start free. Add the team when the project is real.</h2>
    <Row :gutter="3">
      <Col v-for="plan in plans" :key="plan.name" :span="12" :lg="4">
        <article class="d-flex flex-column gap-4 h-100 p-4" :style="plan.featured ? featuredCard : plainCard">
          <div>
            <p class="mb-2 fw-medium">{{ plan.name }}</p>
            <p class="mb-1 fw-semibold" style="font-size: 2.5rem; letter-spacing: -0.05em; line-height: 1">{{ plan.price }}</p>
            <p class="mb-0 small" style="opacity: 0.72">{{ plan.note }}</p>
          </div>
          <ul class="d-flex flex-column gap-2 list-unstyled mb-0 flex-grow-1">
            <li v-for="item in plan.items" :key="item" class="d-flex align-items-center gap-2">
              <Check :size="16" aria-hidden="true" />
              {{ item }}
            </li>
          </ul>
          <Button
            class="w-100"
            :variant="plan.featured ? 'outline' : 'default'"
            :style="plan.featured ? featuredButton : undefined"
          >
            {{ plan.cta }}
          </Button>
        </article>
      </Col>
    </Row>
  </section>
</template>
