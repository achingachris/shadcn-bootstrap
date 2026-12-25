<script setup lang="ts">
import { computed, ref } from "vue";
import type { CSSProperties } from "vue";
import { ArrowRight, Check } from "@lucide/vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Switch } from "@/components/ui/switch";

const plans: { id: string; name: string; monthly: number; summary: string; badge?: string; items: string[] }[] = [
  {
    id: "starter",
    name: "Starter",
    monthly: 0,
    summary: "For solo work or testing a first project.",
    items: ["Up to 3 members", "2 active projects", "Weekly summary email"],
  },
  {
    id: "team",
    name: "Team",
    monthly: 12,
    summary: "For product and engineering teams shipping weekly.",
    badge: "Most popular",
    items: ["Unlimited projects", "Guest review links", "SSO & passkey policy", "Audit log (1 year)"],
  },
  {
    id: "company",
    name: "Company",
    monthly: 29,
    summary: "For multiple teams with residency and compliance needs.",
    items: ["Data residency choice", "SCIM provisioning", "Dedicated support", "Custom invoicing"],
  },
];

const onInvertedBadge: CSSProperties = {
  background: "var(--background)",
  color: "var(--foreground)",
  borderColor: "var(--background)",
};

function cardStyle(isSelected: boolean): CSSProperties {
  return isSelected
    ? {
        background: "var(--foreground)",
        color: "var(--background)",
        border: "1px solid var(--foreground)",
        borderRadius: "calc(var(--radius) + 6px)",
        cursor: "pointer",
      }
    : {
        background: "var(--background)",
        color: "var(--foreground)",
        border: "1px solid var(--border)",
        borderRadius: "calc(var(--radius) + 6px)",
        cursor: "pointer",
      };
}

const yearly = ref(true);
const selected = ref("team");
const confirmed = ref(false);

const activePlan = computed(() => plans.find((plan) => plan.id === selected.value) ?? plans[1]);
const activePrice = computed(() => (yearly.value ? activePlan.value.monthly * 10 : activePlan.value.monthly));

function choose(id: string) {
  selected.value = id;
  confirmed.value = false;
}

function startOnFree() {
  selected.value = "starter";
  confirmed.value = true;
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
    <div class="w-100 d-flex flex-column gap-5" style="max-width: 62rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-4 border-bottom pb-4">
        <div>
          <p class="fg-3 small mb-1">Step 3 of 3 · Plan</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Choose how Northwind starts</h1>
        </div>
        <div class="d-flex align-items-center gap-2">
          <span id="onboarding-billing-toggle" class="small">Bill yearly (2 months free)</span>
          <Switch v-model="yearly" aria-labelledby="onboarding-billing-toggle" />
        </div>
      </header>

      <div role="radiogroup" aria-label="Workspace plan">
        <Row :gutter="4">
          <Col v-for="plan in plans" :key="plan.id" :span="12" :lg="4">
            <button
              type="button"
              role="radio"
              :aria-checked="selected === plan.id"
              class="w-100 h-100 text-start p-5 d-flex flex-column gap-4"
              :style="cardStyle(selected === plan.id)"
              @click="choose(plan.id)"
            >
              <div class="d-flex align-items-center justify-content-between gap-2 w-100">
                <span class="fw-semibold">{{ plan.name }}</span>
                <Badge v-if="plan.badge" variant="outline" :style="selected === plan.id ? onInvertedBadge : undefined">
                  {{ plan.badge }}
                </Badge>
              </div>

              <div>
                <p class="mb-1">
                  <span
                    v-if="yearly && plan.monthly > 0"
                    class="text-decoration-line-through me-2 small"
                    style="opacity: 0.6; font-variant-numeric: tabular-nums"
                  >
                    ${{ plan.monthly * 12 }}
                  </span>
                  <span
                    class="fw-semibold"
                    style="font-size: 2.25rem; letter-spacing: -0.05em; line-height: 1; font-variant-numeric: tabular-nums"
                  >
                    ${{ yearly ? plan.monthly * 10 : plan.monthly }}
                  </span>
                </p>
                <p class="small mb-0" style="opacity: 0.72">
                  {{ plan.monthly === 0 ? "Free forever" : yearly ? "per seat, per year" : "per seat, per month" }}
                </p>
              </div>

              <p class="small mb-0" style="opacity: 0.8">{{ plan.summary }}</p>

              <ul class="list-unstyled d-flex flex-column gap-2 mb-0 small mt-auto">
                <li v-for="item in plan.items" :key="item" class="d-flex align-items-center gap-2">
                  <Check :size="14" aria-hidden="true" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </button>
          </Col>
        </Row>
      </div>

      <footer class="border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
        <p v-if="confirmed" role="status" class="mb-0 fw-medium">
          Selected {{ activePlan.name }} (${{ activePrice }} {{ yearly ? "yearly" : "monthly" }}). No card charged during
          the 14-day trial.
        </p>
        <p v-else class="fg-3 small mb-0">
          Selected: <strong class="fg-body">{{ activePlan.name }}</strong> ·
          {{
            activePlan.monthly === 0
              ? "Free"
              : `$${activePrice} per seat ${yearly ? "per year" : "per month"} after 14-day trial`
          }}
        </p>

        <div class="d-flex flex-wrap align-items-center gap-2">
          <Button type="button" variant="ghost" @click="startOnFree">Start on Free</Button>
          <Button type="button" @click="confirmed = true">
            {{ activePlan.monthly === 0 ? "Continue on Starter" : `Start 14-day ${activePlan.name} trial` }}
            <ArrowRight :size="15" aria-hidden="true" />
          </Button>
        </div>
      </footer>
    </div>
  </main>
</template>
