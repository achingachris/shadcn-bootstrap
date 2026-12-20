<script setup lang="ts">
import { Check, Minus } from "@lucide/vue";

const rows: [string, boolean, boolean][] = [
  ["The plan lives on the work", true, false],
  ["A review that closes", true, false],
  ["A guest on one project", true, false],
  ["A weekly note, already written", true, false],
  ["Another inbox", false, true],
  ["A Friday slide", false, true],
];
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="mb-4" style="letter-spacing: -0.03em">Acme, beside the usual suite</h2>
    <div class="table-responsive">
      <table class="table align-middle mb-0">
        <thead>
          <tr>
            <th scope="col">{{ " " }}</th>
            <th scope="col">Acme</th>
            <th scope="col">The usual suite</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="[label, acme, usual] in rows" :key="label">
            <th scope="row" class="fw-medium">{{ label }}</th>
            <td v-for="(on, i) in [acme, usual]" :key="i">
              <Check v-if="on" :size="16" aria-label="Yes" />
              <Minus v-else :size="16" class="fg-3" aria-label="No" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
