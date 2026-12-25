<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const questions = [
  ["Who can see a project?", "The team that owns it. A guest sees only the project you invite them to."],
  ["Can I leave?", "Yes. Export the projects first. We keep a copy for 30 days, then delete it."],
  ["Where does the data sit?", "You pick the region when the workspace is created. It does not move unless you ask."],
  ["Do you train on our work?", "No. Projects are not used to train a model."],
  ["What does support cover?", "Weekdays, by email, for every paid seat. Company plans add a named contact."],
];
</script>

<template>
  <section class="px-7 py-11">
    <div class="d-flex flex-column lg:flex-row gap-5">
      <h2 class="mb-0" style="max-width: 12rem; letter-spacing: -0.03em">Before you start</h2>
      <Accordion type="single" collapsible default-value="q-0" class="flex-grow-1">
        <AccordionItem v-for="([question, answer], index) in questions" :key="question" :value="`q-${index}`">
          <AccordionTrigger>{{ question }}</AccordionTrigger>
          <AccordionContent>
            <p class="mb-0" style="max-width: 36rem">{{ answer }}</p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  </section>
</template>
