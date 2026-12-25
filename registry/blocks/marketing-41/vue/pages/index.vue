<script setup lang="ts">
import { Col, Row } from "@/components/ui/grid";
</script>

<template>
  <section class="px-7 py-11">
    <p class="fg-3 small mb-3">Northwind</p>
    <Row :gutter="5" class="align-items-end">
      <Col :span="12" :lg="5">
        <p class="mb-2 fw-semibold" style="font-size: clamp(4rem, 10vw, 7rem); letter-spacing: -0.07em; line-height: 0.85">
          40%
        </p>
        <p class="mb-0 h4">less time in review</p>
      </Col>
      <Col :span="12" :lg="7">
        <h2 class="mb-3" style="font-size: clamp(1.75rem, 3vw, 2.25rem); letter-spacing: -0.03em">
          The Monday meeting ended.
        </h2>
        <p class="mb-3">Northwind put the brief, the comments, and the approval on one page. The deck they rebuilt every Thursday went away.</p>
        <p class="fg-3 mb-4">One meeting removed each week. Three days from brief to ship.</p>
        <a href="#" class="fw-medium" style="cursor: pointer">Read the study</a>
      </Col>
    </Row>
  </section>
</template>
