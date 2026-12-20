<script setup lang="ts">
import { ref } from "vue";
import { ArrowLeft, ArrowRight, Plus } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

type Stage = "Backlog" | "In Progress" | "Review" | "Done";

interface CardItem {
  id: string;
  title: string;
  tag: string;
  stage: Stage;
}

const stages: Stage[] = ["Backlog", "In Progress", "Review", "Done"];

const seed: CardItem[] = [
  { id: "K-101", title: "Audit RTL padding on sidebar", tag: "CSS", stage: "Backlog" },
  { id: "K-102", title: "Add SCIM group mapping", tag: "Auth", stage: "In Progress" },
  { id: "K-103", title: "Benchmark 1k-row virtual table", tag: "Perf", stage: "In Progress" },
  { id: "K-104", title: "Publish v0.0.6 changelog", tag: "Docs", stage: "Review" },
  { id: "K-105", title: "Migrate dark theme tokens", tag: "Tokens", stage: "Done" },
];

const cards = ref<CardItem[]>(seed);
const title = ref("");

const itemsIn = (stage: Stage) => cards.value.filter((c) => c.stage === stage);

function move(id: string, delta: -1 | 1) {
  cards.value = cards.value.map((card) => {
    if (card.id !== id) return card;
    const nextIdx = stages.indexOf(card.stage) + delta;
    if (nextIdx < 0 || nextIdx >= stages.length) return card;
    return { ...card, stage: stages[nextIdx] };
  });
}

function addCard() {
  const clean = title.value.trim();
  if (!clean) return;
  cards.value = [{ id: `K-${106 + cards.value.length}`, title: clean, tag: "Task", stage: "Backlog" }, ...cards.value];
  title.value = "";
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 78rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Sprint 14</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Kanban board</h1>
      </div>
      <form class="d-flex gap-2" @submit.prevent="addCard">
        <Input v-model="title" placeholder="Add card to Backlog..." aria-label="New card title" style="width: 14rem" />
        <Button type="submit" size="sm">
          <Plus :size="14" aria-hidden="true" />
          Add
        </Button>
      </form>
    </header>

    <Row class="g-3">
      <Col v-for="(stage, stageIndex) in stages" :key="stage" :sm="6" :lg="3">
        <section class="bg-1 border p-3 h-100 d-flex flex-column gap-3" style="border-radius: var(--radius)">
          <div class="d-flex align-items-center justify-content-between">
            <h2 class="h6 mb-0">{{ stage }}</h2>
            <Badge variant="outline">{{ itemsIn(stage).length }}</Badge>
          </div>

          <div class="d-flex flex-column gap-2">
            <article
              v-for="card in itemsIn(stage)"
              :key="card.id"
              class="bg-body border p-3 d-flex flex-column gap-2"
              style="border-radius: var(--radius)"
            >
              <div class="d-flex align-items-center justify-content-between">
                <span class="fg-3 font-monospace" style="font-size: 0.75rem">{{ card.id }}</span>
                <Badge variant="outline">{{ card.tag }}</Badge>
              </div>
              <p class="small fw-medium mb-0">{{ card.title }}</p>
              <div class="d-flex justify-content-between pt-1">
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  :disabled="stageIndex === 0"
                  :aria-label="`Move ${card.title} left`"
                  @click="move(card.id, -1)"
                >
                  <ArrowLeft :size="13" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  :disabled="stageIndex === stages.length - 1"
                  :aria-label="`Move ${card.title} right`"
                  @click="move(card.id, 1)"
                >
                  <ArrowRight :size="13" aria-hidden="true" />
                </Button>
              </div>
            </article>
          </div>
        </section>
      </Col>
    </Row>
  </main>
</template>
