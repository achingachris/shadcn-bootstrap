<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";
</script>

<template>
  <section class="border-bottom">
    <Row class="g-0 align-items-stretch">
      <Col :span="12" :lg="6" class="lg:order-2">
        <div class="h-100" style="min-block-size: 18rem">
          <Image fluid src="/placeholder.svg" alt="" class="object-fit-cover w-100 h-100" style="min-block-size: 18rem" />
        </div>
      </Col>
      <Col :span="12" :lg="6" class="lg:order-1">
        <div
          class="h-100 d-flex flex-column justify-content-center gap-3 p-7 md:p-11"
          style="background: var(--foreground); color: var(--background)"
        >
          <p class="small mb-0 text-uppercase" style="letter-spacing: 0.08em; color: inherit; opacity: 0.7">Spring 2026</p>
          <h1 class="fs-3xl mb-0" style="letter-spacing: -0.04em; color: inherit">Soft layers</h1>
          <p class="mb-0" style="max-width: 28rem; color: inherit; opacity: 0.85">
            Light knits and washed cotton for cooler mornings and long afternoons.
          </p>
          <Button
            as="a"
            href="#"
            class="align-self-start mt-2"
            style="
              --bs-btn-color: var(--foreground);
              --bs-btn-bg: var(--background);
              --bs-btn-border-color: var(--background);
              --bs-btn-hover-color: var(--background);
              --bs-btn-hover-bg: transparent;
              --bs-btn-hover-border-color: var(--background);
            "
          >
            Shop the collection
          </Button>
        </div>
      </Col>
    </Row>
  </section>
</template>
