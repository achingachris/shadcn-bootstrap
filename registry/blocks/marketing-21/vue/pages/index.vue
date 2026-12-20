<script setup lang="ts">
import { Check, Minus } from "@lucide/vue";

const plans = ["Starter", "Team", "Company"];
const rows: [string, ...Array<string | boolean>][] = [
  ["Projects", "1", "Unlimited", "Unlimited"],
  ["Guests", false, true, true],
  ["SSO", false, true, true],
  ["Region choice", false, false, true],
  ["A security review", false, false, true],
  ["Invoicing", false, false, true],
];
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="mb-4" style="letter-spacing: -0.03em">Where the plans differ</h2>
    <div class="table-responsive">
      <table class="table align-middle mb-0">
        <thead>
          <tr>
            <th scope="col">Feature</th>
            <th v-for="plan in plans" :key="plan" scope="col" :class="plan === 'Team' ? 'bg-1' : undefined">
              {{ plan }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="[feature, ...values] in rows" :key="feature">
            <th scope="row" class="fw-medium">{{ feature }}</th>
            <td v-for="(value, index) in values" :key="plans[index]" :class="plans[index] === 'Team' ? 'bg-1' : undefined">
              <span :class="plans[index] === 'Team' ? 'fw-semibold' : undefined">
                <Check v-if="value === true" :size="16" aria-label="Included" />
                <Minus v-else-if="value === false" :size="16" class="fg-3" aria-label="Not included" />
                <template v-else>{{ value }}</template>
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
