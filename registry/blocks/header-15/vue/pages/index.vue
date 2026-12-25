<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

const notes = [
  { title: "Open with the claim", body: "The first line should be the reason to stay, not the product name." },
  { title: "Keep the actions together", body: "One primary action, one quiet one. A third action belongs further down." },
  { title: "Leave room under it", body: "A heading introduces the section. It should not be the whole section." },
];
</script>

<template>
  <section class="d-flex min-vh-100 flex-column gap-5 px-7 py-11">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div class="d-flex flex-column gap-2" style="max-width: 36rem">
        <p class="fg-3 small mb-0">Field notes</p>
        <h2 class="h2 mb-0">How to open a section</h2>
        <p class="fg-3 mb-0">An eyebrow, a title, a sentence, and a link that leads to the rest. Use it between parts of a long page.</p>
      </div>
      <Button variant="ghost" class="gap-2">
        See all notes
        <ArrowRight />
      </Button>
    </header>
    <Row :gutter="4">
      <Col v-for="note in notes" :key="note.title" :span="12" :md="4">
        <Card class="h-100">
          <CardHeader>
            <CardTitle>{{ note.title }}</CardTitle>
            <CardDescription>{{ note.body }}</CardDescription>
          </CardHeader>
        </Card>
      </Col>
    </Row>
  </section>
</template>
