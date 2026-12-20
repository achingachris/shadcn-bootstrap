<script setup lang="ts">
import { Col, Row } from "@/components/ui/grid";
import { Figure, FigureCaption, Image } from "@/components/ui/image";

const rows = [
  { title: "Write it once", body: "The brief lives on the project. People comment on the line, not in a side thread.", alt: "A brief with three comments in the margin", flip: false },
  { title: "Review it in the open", body: "The reviewer sees the change and the reason. Approval is a button, and the record stays.", alt: "A review with an approval at the top", flip: true },
  { title: "Ship the quiet version", body: "What went out, who signed it, and what is next. The week closes without a meeting.", alt: "A weekly note listing what shipped", flip: false },
];
</script>

<template>
  <section class="d-flex flex-column gap-8 px-7 py-11">
    <Row v-for="row in rows" :key="row.title" :gutter="5" class="align-items-center">
      <Col :span="12" :lg="7" :class="row.flip ? 'lg:order-2' : undefined">
        <Figure class="mb-0">
          <Image fluid src="/placeholder.svg" :alt="row.alt" class="w-100 object-fit-cover bg-1" style="aspect-ratio: 16 / 10" />
          <FigureCaption class="fg-3 small mt-2">{{ row.alt }}</FigureCaption>
        </Figure>
      </Col>
      <Col :span="12" :lg="5" :class="row.flip ? 'lg:order-1' : undefined">
        <h2 class="h1 mb-3" style="letter-spacing: -0.04em">{{ row.title }}</h2>
        <p class="mb-0" style="font-size: 1.125rem; line-height: 1.5">{{ row.body }}</p>
      </Col>
    </Row>
  </section>
</template>
