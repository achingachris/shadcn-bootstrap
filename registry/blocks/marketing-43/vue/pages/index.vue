<script setup lang="ts">
import { Image } from "@/components/ui/image";

const projects = [
  ["Harbor site", "2026", "A marketing site with one job: book a conversation.", "16 / 9"],
  ["Fieldnote app", "2025", "The letter, and the archive behind it.", "4 / 3"],
  ["Parcel tracking", "2025", "A status page a customer can read without an account.", "1 / 1"],
];
</script>

<template>
  <section class="px-7 py-11">
    <h2 class="mb-4" style="letter-spacing: -0.03em">Recent work</h2>
    <div class="d-flex flex-column gap-5">
      <a
        v-for="([title, year, body, ratio], index) in projects"
        :key="title"
        href="#"
        class="text-decoration-none fg-body"
        style="cursor: pointer"
      >
        <Image
          fluid
          src="/placeholder.svg"
          alt=""
          class="w-100 object-fit-cover bg-1 mb-3"
          :style="{ aspectRatio: ratio, maxHeight: index === 0 ? '28rem' : '16rem' }"
        />
        <span class="d-flex justify-content-between gap-3">
          <span class="h4 mb-0">{{ title }}</span>
          <span class="fg-3">{{ year }}</span>
        </span>
        <span class="d-block mt-1" style="max-width: 32rem">{{ body }}</span>
      </a>
    </div>
  </section>
</template>
