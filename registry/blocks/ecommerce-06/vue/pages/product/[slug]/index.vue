<script setup lang="ts">
import { computed, ref } from "vue";
import { Heart } from "@lucide/vue";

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
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Image } from "@/components/ui/image";

const images = ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"];
const colors = [
  { id: "sand", label: "Sand" },
  { id: "ink", label: "Ink" },
  { id: "clay", label: "Clay" },
];
const sizes = ["XS", "S", "M", "L", "XL"];
const sizeChart = [
  ["XS", "34", "27"],
  ["S", "36", "28"],
  ["M", "38", "29"],
  ["L", "41", "30"],
  ["XL", "44", "31"],
];

const activeImage = ref(0);
const color = ref("sand");
const size = ref("M");
const added = ref(false);

const colorLabel = computed(() => colors.find((item) => item.id === color.value)?.label);

function addToCart() {
  added.value = true;
  window.setTimeout(() => (added.value = false), 1800);
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 72rem">
    <Row :gutter="6">
      <Col :span="12" :lg="7">
        <div class="d-flex flex-column gap-3">
          <div class="ratio-1x1 position-relative overflow-hidden d-block border bg-2">
            <Image :src="images[activeImage]" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
          </div>
          <div class="d-flex gap-2" role="list">
            <button
              v-for="(src, index) in images"
              :key="src + index"
              type="button"
              role="listitem"
              class="border p-0 overflow-hidden"
              :style="{
                inlineSize: '4.5rem',
                blockSize: '4.5rem',
                outline: activeImage === index ? '2px solid var(--foreground)' : undefined,
                outlineOffset: '2px',
              }"
              :aria-label="`Show image ${index + 1}`"
              :aria-current="activeImage === index"
              @click="activeImage = index"
            >
              <Image fluid :src="src" alt="" class="w-100 h-100 object-fit-cover" />
            </button>
          </div>
        </div>
      </Col>
      <Col :span="12" :lg="5">
        <div class="d-flex flex-column gap-4">
          <div>
            <p class="fg-3 small mb-1">Essentials</p>
            <h1 class="h2 mb-2" style="letter-spacing: -0.04em">Boxy linen shirt</h1>
            <p class="mb-0 fs-lg" style="font-variant-numeric: tabular-nums">$128</p>
          </div>

          <p class="mb-0">A relaxed shirt in washed linen with a clean collar and soft structure.</p>

          <div>
            <Label class="mb-2 d-block">Color: {{ colorLabel }}</Label>
            <div class="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Color">
              <button
                v-for="item in colors"
                :key="item.id"
                type="button"
                role="radio"
                :aria-checked="color === item.id"
                class="btn btn-outline"
                @click="color = item.id"
              >
                {{ item.label }}
              </button>
            </div>
          </div>

          <div>
            <div class="d-flex align-items-center justify-content-between mb-2">
              <Label class="mb-0">Size</Label>
              <Dialog id="size-guide">
                <DialogTrigger :as="Button" type="button" variant="link" size="sm" class="px-0">Size guide</DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Size guide</DialogTitle>
                    <DialogDescription>Body measurements in inches. Pick the closest chest size.</DialogDescription>
                  </DialogHeader>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Size</TableHead>
                        <TableHead>Chest</TableHead>
                        <TableHead>Length</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow v-for="row in sizeChart" :key="row[0]">
                        <TableCell>{{ row[0] }}</TableCell>
                        <TableCell>{{ row[1] }}</TableCell>
                        <TableCell>{{ row[2] }}</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                  <DialogFooter>
                    <DialogClose :as="Button" type="button" variant="outline">Close</DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <div class="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
              <button
                v-for="item in sizes"
                :key="item"
                type="button"
                role="radio"
                :aria-checked="size === item"
                :class="`btn ${size === item ? 'btn-solid' : 'btn-outline'}`"
                @click="size = item"
              >
                {{ item }}
              </button>
            </div>
          </div>

          <Separator />

          <div class="d-flex flex-wrap gap-2">
            <Button type="button" class="flex-grow-1" @click="addToCart">{{ added ? "Added" : "Add to cart" }}</Button>
            <Button type="button" variant="outline" aria-label="Save to wishlist">
              <Heart :size="16" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Col>
    </Row>
  </main>
</template>
