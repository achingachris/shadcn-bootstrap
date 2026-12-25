<script setup lang="ts">
import { Figure, FigureCaption, Image } from "@/components/ui/image";

const shots = [
  ["A tall study of the studio wall", "3 / 4"],
  ["The desk, from above", "1 / 1"],
  ["A wide view of the room", "4 / 3"],
  ["Notes pinned in a column", "3 / 5"],
  ["The window in the afternoon", "4 / 5"],
  ["A square of the materials", "1 / 1"],
];
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="visually-hidden">Pictures from the studio</h2>
    <div :class="$style.masonry">
      <Figure v-for="[alt, ratio] in shots" :key="alt" :class="$style.item">
        <Image fluid src="/placeholder.svg" :alt="alt" :style="{ aspectRatio: ratio }" />
        <FigureCaption>{{ alt }}</FigureCaption>
      </Figure>
    </div>
  </section>
</template>

<style module>
@layer custom {
  .masonry {
    columns: 1;
    column-gap: 1.25rem;
  }

  .item {
    display: block;
    margin: 0 0 1.25rem;
    break-inside: avoid;
  }

  .item img {
    display: block;
    width: 100%;
    object-fit: cover;
    background: var(--muted);
  }

  .item figcaption {
    margin-top: 0.4rem;
    font-size: 0.875rem;
    color: var(--muted-foreground);
  }

  @media (min-width: 768px) {
    .masonry {
      columns: 2;
    }
  }

  @media (min-width: 992px) {
    .masonry {
      columns: 3;
    }
  }
}
</style>
