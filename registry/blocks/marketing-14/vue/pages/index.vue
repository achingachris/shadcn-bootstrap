<script setup lang="ts">
const steps = [
  ["01", "Write the brief", "One page. The goal, the constraint, and who decides."],
  ["02", "Review it", "Comments land on the line. Someone approves, and the thread closes."],
  ["03", "Ship the note", "The week writes itself from what changed. You send it on Friday."],
];
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="mb-5" style="letter-spacing: -0.03em">How a week goes</h2>
    <ol :class="[$style.steps, 'list-unstyled mb-0']">
      <li v-for="[n, title, body] in steps" :key="n" :class="$style.step">
        <p class="fg-3 mb-3" style="font-variant-numeric: tabular-nums">{{ n }}</p>
        <h3 class="h4 mb-2">{{ title }}</h3>
        <p class="mb-0" style="max-width: 22rem">{{ body }}</p>
      </li>
    </ol>
  </section>
</template>

<style module>
@layer custom {
  .steps {
    display: grid;
    gap: 1.5rem;
  }

  @media (min-width: 992px) {
    .steps {
      grid-template-columns: repeat(3, 1fr);
      gap: 0;
    }

    .step {
      padding-inline-end: 2rem;
    }

    .step + .step {
      padding-inline-start: 2rem;
      border-left: 1px solid var(--border);
    }
  }
}
</style>
