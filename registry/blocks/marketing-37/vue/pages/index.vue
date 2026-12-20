<script setup lang="ts">
const events = [
  ["2019", "The first project", "We built Acme to run our own work, and we kept the parts we opened every day."],
  ["2021", "Other teams", "Northwind asked to use it. We charged for seats and answered the mail ourselves."],
  ["2023", "The review", "Approval moved onto the project. The side thread went away."],
  ["2026", "Still small", "The same product, more teams, and a Friday note that still goes out."],
];
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="visually-hidden">A short history</h2>
    <ol :class="$style.rail">
      <li v-for="[year, title, body] in events" :key="year" :class="$style.item">
        <p :class="$style.year">{{ year }}</p>
        <h3 class="h5 mb-2">{{ title }}</h3>
        <p class="fg-3 mb-0">{{ body }}</p>
      </li>
    </ol>
  </section>
</template>

<style module>
@layer custom {
  .rail {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0;
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .item {
    padding: 1.25rem 1.5rem 1.5rem 0;
    border-top: 1px solid var(--border);
  }

  .year {
    margin-bottom: 0.75rem;
    font-size: clamp(2.25rem, 4vw, 3.25rem);
    font-variant-numeric: tabular-nums;
    font-weight: 500;
    line-height: 1;
    letter-spacing: -0.05em;
  }

  @media (min-width: 992px) {
    .rail {
      grid-template-columns: repeat(4, 1fr);
    }
  }
}
</style>
