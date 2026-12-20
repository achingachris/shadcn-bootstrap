<script setup lang="ts">
import { computed, ref } from "vue";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Image, Figure, FigureCaption } from "@/components/ui/image";

const categories = ["All", "Studio", "Field", "Archive"] as const;

const shots = [
  { id: "1", caption: "North window at noon", category: "Studio" },
  { id: "2", caption: "Tools on the bench", category: "Studio" },
  { id: "3", caption: "Coast path in fog", category: "Field" },
  { id: "4", caption: "Market crates before open", category: "Field" },
  { id: "5", caption: "Contact sheet, 1998", category: "Archive" },
  { id: "6", caption: "Letterpress proof", category: "Archive" },
  { id: "7", caption: "Shelf of sample books", category: "Studio" },
  { id: "8", caption: "Harbor wall at dusk", category: "Field" },
] as const;

const category = ref<(typeof categories)[number]>("All");

const visible = computed(() =>
  category.value === "All" ? shots : shots.filter((shot) => shot.category === category.value),
);
</script>

<template>
  <section class="px-7 py-11">
    <div class="mx-auto d-flex flex-column gap-5" style="max-width: 64rem">
      <header class="d-flex flex-column gap-3">
        <div>
          <h1 class="h2 mb-2" style="letter-spacing: -0.03em">Gallery</h1>
          <p class="fg-3 mb-0">A uniform grid with captions. Filter by category; this is not a masonry wall.</p>
        </div>
        <div class="d-flex flex-wrap gap-2" role="group" aria-label="Category filter">
          <Button
            v-for="item in categories"
            :key="item"
            type="button"
            size="sm"
            :variant="category === item ? 'default' : 'outline'"
            :aria-pressed="category === item"
            @click="category = item"
          >
            {{ item }}
          </Button>
        </div>
      </header>

      <p v-if="visible.length === 0" class="fg-3 mb-0" role="status">No images in this category.</p>
      <Row v-else :gutter="4">
        <Col v-for="shot in visible" :key="shot.id" :span="12" :sm="6" :lg="3">
          <Figure class="mb-0 w-100">
            <Image
              fluid
              src="/placeholder.svg"
              :alt="shot.caption"
              class="w-100 object-fit-cover border"
              style="aspect-ratio: 4 / 3"
            />
            <FigureCaption class="mt-2 d-flex justify-content-between gap-2">
              <span>{{ shot.caption }}</span>
              <span class="fg-3">{{ shot.category }}</span>
            </FigureCaption>
          </Figure>
        </Col>
      </Row>
    </div>
  </section>
</template>
