<script setup lang="ts">
const questions = [
  ["Who can see a project?", "The team that owns it, plus any guest you invite to that project."],
  ["Can I leave?", "Export first. We keep a copy for 30 days, then delete it."],
  ["Where does the data sit?", "You pick the region at the start. It stays there."],
  ["Do you train on our work?", "No. A project is not used to train a model."],
  ["What does a seat include?", "The projects, the review, the Friday note, and weekday email."],
  ["How do guests work?", "A guest opens one project. They never see the rest of the workspace."],
];
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="mb-4" style="letter-spacing: -0.03em">Short answers</h2>
    <div class="d-grid grid-cols-1 md:grid-cols-2 column-gap-5">
      <div v-for="[question, answer] in questions" :key="question" class="border-top py-4 pe-4">
        <h3 class="h5 mb-2">{{ question }}</h3>
        <p class="mb-0">{{ answer }}</p>
      </div>
    </div>
  </section>
</template>
