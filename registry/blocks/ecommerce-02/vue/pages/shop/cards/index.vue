<script setup lang="ts">
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";

const cards = [
  {
    id: "simple",
    label: "Simple",
    name: "Cotton tee",
    price: "$32",
    kind: "simple" as const,
  },
  {
    id: "quick",
    label: "Quick view",
    name: "Denim jacket",
    price: "$148",
    kind: "quick" as const,
  },
  {
    id: "hover",
    label: "Hover image",
    name: "Wool scarf",
    price: "$64",
    kind: "hover" as const,
  },
];
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 64rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Components</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Product card patterns</h1>
    </header>

    <Row :cols="{ base: 1, md: 3 }" :gutter="5">
      <Col v-for="card in cards" :key="card.id">
        <p class="fg-3 small mb-2">{{ card.label }}</p>
        <article class="d-flex flex-column gap-3">
          <a
            v-if="card.kind === 'hover'"
            href="#"
            :class="`ratio-1x1 position-relative overflow-hidden d-block border ${$style.hoverSwap}`"
            :aria-label="`${card.name}, alternate view on hover`"
          >
            <Image fluid src="/placeholder.svg" alt="" :class="$style.primary" />
            <Image fluid src="/placeholder.svg" alt="" :class="$style.alt" style="filter: invert(0.08)" />
          </a>
          <a v-else href="#" class="ratio-1x1 position-relative overflow-hidden d-block border bg-2 text-decoration-none" :aria-label="card.name">
            <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
          </a>
          <div>
            <a href="#" class="fw-medium text-decoration-none d-block" style="color: inherit">{{ card.name }}</a>
            <p class="mb-0 mt-1" style="font-variant-numeric: tabular-nums">{{ card.price }}</p>
          </div>
          <Dialog v-if="card.kind === 'quick'" id="quick-view-demo">
            <DialogTrigger :as="Button" type="button" variant="outline" size="sm" class="align-self-start">
              Quick view
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{{ card.name }}</DialogTitle>
                <DialogDescription>A short look at fit and fabric before you open the full page.</DialogDescription>
              </DialogHeader>
              <div class="ratio-4x3 position-relative overflow-hidden d-block border mb-3">
                <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
              </div>
              <p class="mb-0" style="font-variant-numeric: tabular-nums">{{ card.price }}</p>
              <DialogFooter>
                <DialogClose :as="Button" type="button" variant="outline">Close</DialogClose>
                <Button type="button">Add to cart</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button v-else variant="outline" size="sm" class="align-self-start" as="a" href="#">View</Button>
        </article>
      </Col>
    </Row>
  </main>
</template>

<style module>
@layer custom {
  .hoverSwap {
    position: relative;
    overflow: hidden;
  }

  .hoverSwap img {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    transition: opacity 200ms ease;
  }

  .hoverSwap .primary,
  .hoverSwap .alt {
    position: absolute;
    inset: 0;
  }

  .hoverSwap .alt {
    opacity: 0;
  }

  .hoverSwap:hover .primary,
  .hoverSwap:focus-within .primary {
    opacity: 0;
  }

  .hoverSwap:hover .alt,
  .hoverSwap:focus-within .alt {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    .hoverSwap img {
      transition: none;
    }
  }
}
</style>
