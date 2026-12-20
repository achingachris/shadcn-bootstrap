<script setup lang="ts">
const speakers = [
  ["Amina Okonkwo", "The state of the work", "Northwind"],
  ["Mei Lin", "Reviews that end", "Harbor"],
  ["Jordan Kim", "A quieter interface", "Lumen"],
  ["Elena Voss", "The Friday note", "Fieldnote"],
];
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="visually-hidden">Who is on stage</h2>
    <ol class="list-unstyled mb-0">
      <li v-for="([name, talk, org], index) in speakers" :key="name" class="d-flex gap-4 align-items-baseline border-top py-4">
        <span class="fg-3" style="width: 2rem; font-variant-numeric: tabular-nums">0{{ index + 1 }}</span>
        <div>
          <h3 class="mb-1" style="font-size: clamp(1.75rem, 3vw, 2.75rem); font-weight: 500; letter-spacing: -0.04em; line-height: 1">
            {{ name }}
          </h3>
          <p class="mb-0">{{ talk }}<span class="fg-3"> · {{ org }}</span></p>
        </div>
      </li>
    </ol>
  </section>
</template>
