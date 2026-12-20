<script setup lang="ts">
import { computed, ref } from "vue";
import { Star } from "@lucide/vue";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const breakdown = [
  { stars: 5, count: 86 },
  { stars: 4, count: 32 },
  { stars: 3, count: 9 },
  { stars: 2, count: 3 },
  { stars: 1, count: 2 },
];

const reviews = [
  {
    id: "r1",
    name: "Amina O.",
    rating: 5,
    date: "2026-02-12",
    title: "True to size",
    body: "Soft hand feel and a clean drape. Washed once with no shrinkage.",
  },
  {
    id: "r2",
    name: "Noah K.",
    rating: 4,
    date: "2026-01-28",
    title: "Great everyday shirt",
    body: "Slightly long in the sleeve for me, but the fabric is excellent.",
  },
  {
    id: "r3",
    name: "Priya N.",
    rating: 5,
    date: "2025-12-04",
    title: "Worth the price",
    body: "Looks tailored without feeling stiff. Wearing it to the office weekly.",
  },
  {
    id: "r4",
    name: "Claire D.",
    rating: 3,
    date: "2025-11-19",
    title: "Nice, runs large",
    body: "Quality is good. I would size down next time.",
  },
];

const total = breakdown.reduce((sum, row) => sum + row.count, 0);
const average = breakdown.reduce((sum, row) => sum + row.stars * row.count, 0) / total;
const averageStars = Math.round(average);

const sort = ref("newest");

const sorted = computed(() => {
  const list = [...reviews];
  if (sort.value === "highest") list.sort((a, b) => b.rating - a.rating);
  else if (sort.value === "lowest") list.sort((a, b) => a.rating - b.rating);
  else list.sort((a, b) => b.date.localeCompare(a.date));
  return list;
});
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 56rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Boxy linen shirt</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Reviews</h1>
    </header>

    <Row :gutter="5" class="align-items-start">
      <Col :span="12" :md="4">
        <div class="d-flex flex-column gap-3">
          <div>
            <p class="fs-3xl mb-1" style="letter-spacing: -0.04em; font-variant-numeric: tabular-nums">
              {{ average.toFixed(1) }}
            </p>
            <!-- Stars: the same markup as each review's rating below. -->
            <span class="d-inline-flex gap-1" :aria-label="`${averageStars} out of 5 stars`">
              <Star
                v-for="n in 5"
                :key="n"
                :size="14"
                aria-hidden="true"
                :fill="n <= averageStars ? 'currentColor' : 'none'"
                :stroke-width="1.5"
              />
            </span>
            <p class="fg-3 small mb-0 mt-1" style="font-variant-numeric: tabular-nums">{{ total }} reviews</p>
          </div>
          <div class="d-flex flex-column gap-2">
            <div v-for="row in breakdown" :key="row.stars" class="d-flex align-items-center gap-2">
              <span class="small" style="inline-size: 3rem; font-variant-numeric: tabular-nums">{{ row.stars }} star</span>
              <Progress :value="(row.count / total) * 100" class="flex-grow-1" :aria-label="`${row.stars} star share`" />
              <span class="fg-3 small" style="inline-size: 2rem; text-align: end; font-variant-numeric: tabular-nums">
                {{ row.count }}
              </span>
            </div>
          </div>
        </div>
      </Col>
      <Col :span="12" :md="8">
        <div class="d-flex justify-content-end mb-3">
          <Field class="mb-0" style="min-width: 11rem">
            <FieldLabel for="review-sort">Sort reviews</FieldLabel>
            <NativeSelect id="review-sort" v-model="sort">
              <NativeSelectOption value="newest">Newest</NativeSelectOption>
              <NativeSelectOption value="highest">Highest rating</NativeSelectOption>
              <NativeSelectOption value="lowest">Lowest rating</NativeSelectOption>
            </NativeSelect>
          </Field>
        </div>
        <div class="d-flex flex-column gap-4">
          <div v-for="(review, index) in sorted" :key="review.id">
            <Separator v-if="index > 0" class="mb-4" />
            <article class="d-flex flex-column gap-2">
              <div class="d-flex align-items-center gap-2">
                <Avatar size="sm">
                  <AvatarFallback>{{ review.name.slice(0, 1) }}</AvatarFallback>
                </Avatar>
                <div class="min-w-0">
                  <p class="mb-0 fw-medium">{{ review.name }}</p>
                  <p class="fg-3 small mb-0">{{ review.date }}</p>
                </div>
              </div>
              <span class="d-inline-flex gap-1" :aria-label="`${review.rating} out of 5 stars`">
                <Star
                  v-for="n in 5"
                  :key="n"
                  :size="14"
                  aria-hidden="true"
                  :fill="n <= review.rating ? 'currentColor' : 'none'"
                  :stroke-width="1.5"
                />
              </span>
              <h2 class="h6 mb-0">{{ review.title }}</h2>
              <p class="mb-0">{{ review.body }}</p>
            </article>
          </div>
        </div>
      </Col>
    </Row>
  </main>
</template>
