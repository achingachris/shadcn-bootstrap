<script setup lang="ts">
import { ref } from "vue";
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
import { Label } from "@/components/ui/label";
import { Image } from "@/components/ui/image";

const sizes = ["S", "M", "L"];

const size = ref("M");
const added = ref(false);

function addToCart() {
  added.value = true;
  window.setTimeout(() => (added.value = false), 1600);
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
    <header>
      <p class="fg-3 small mb-1">Product grid preview</p>
      <h1 class="h4 mb-0" style="letter-spacing: -0.03em">Open quick view from a card</h1>
    </header>

    <article class="d-flex flex-column gap-3">
      <div class="ratio-1x1 position-relative overflow-hidden d-block border">
        <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
      </div>
      <div>
        <p class="fw-medium mb-1">Pleated midi skirt</p>
        <p class="mb-0" style="font-variant-numeric: tabular-nums">$110</p>
      </div>

      <Dialog id="product-quick-view">
        <DialogTrigger :as="Button" type="button" variant="outline">Quick view</DialogTrigger>
        <DialogContent class="dialog-lg">
          <DialogHeader>
            <DialogTitle>Pleated midi skirt</DialogTitle>
            <DialogDescription>Pick a size and add it without leaving the grid.</DialogDescription>
          </DialogHeader>
          <Row :gutter="4" class="mb-3">
            <Col :span="12" :md="6">
              <div class="ratio-1x1 position-relative overflow-hidden d-block border">
                <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
              </div>
            </Col>
            <Col :span="12" :md="6">
              <p class="fs-lg mb-3" style="font-variant-numeric: tabular-nums">$110</p>
              <Label class="mb-2 d-block">Size</Label>
              <div class="d-flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Size">
                <button
                  v-for="item in sizes"
                  :key="item"
                  type="button"
                  role="radio"
                  :aria-checked="size === item"
                  :class="['btn', size === item ? 'btn-solid' : 'btn-outline']"
                  @click="size = item"
                >
                  {{ item }}
                </button>
              </div>
              <p class="fg-3 small mb-0">In stock · ships in 2 days</p>
            </Col>
          </Row>
          <DialogFooter>
            <DialogClose :as="Button" type="button" variant="outline">Close</DialogClose>
            <Button type="button" @click="addToCart">{{ added ? "Added" : "Add to cart" }}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </article>
  </main>
</template>
