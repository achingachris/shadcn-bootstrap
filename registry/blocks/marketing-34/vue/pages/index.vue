<script setup lang="ts">
const people = [
  ["Amina Okonkwo", "Product", "Writes the brief and closes the review."],
  ["Jordan Kim", "Design", "Keeps the interface quieter than the work."],
  ["Mei Lin", "Engineering", "Ships the Friday note from what changed."],
  ["Samir Rahman", "Operations", "Answers the mail the same day."],
  ["Elena Voss", "Editorial", "Edits the journal and the letter."],
  ["Noah Adeyemi", "Support", "Sits with a project until it makes sense."],
];
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="mb-4" style="letter-spacing: -0.03em">Who answers</h2>
    <ul class="list-unstyled mb-0 border-top">
      <li v-for="[name, role, line] in people" :key="name" class="py-3 border-bottom">
        <span class="fw-medium">{{ name }}</span>
        <span class="fg-3 ms-3">{{ role }}</span>
        <p class="mb-0 mt-1" style="max-width: 36rem">{{ line }}</p>
      </li>
    </ul>
  </section>
</template>
