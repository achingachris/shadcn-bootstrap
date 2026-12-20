<script setup lang="ts">
import { ref } from "vue";
import { Plus } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Chip, ChipRemove } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";

const tags = ref(["bootstrap-6", "tokens", "a11y", "rtl", "dark-mode", "registry"]);
const draft = ref("");

function addTag() {
  const clean = draft.value.trim().toLowerCase().replace(/\s+/g, "-");
  if (!clean || tags.value.includes(clean)) return;
  tags.value = [...tags.value, clean];
  draft.value = "";
}

function removeTag(tag: string) {
  tags.value = tags.value.filter((item) => item !== tag);
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 52rem">
    <header>
      <p class="fg-3 small mb-1">Taxonomy</p>
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Badge and tag list</h1>
    </header>

    <section class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
      <h2 class="h6 mb-0">Editable tags</h2>
      <div class="d-flex flex-wrap gap-2">
        <Chip v-for="tag in tags" :key="tag" variant="outline">
          {{ tag }}
          <ChipRemove :aria-label="`Remove ${tag}`" @click="removeTag(tag)" />
        </Chip>
      </div>
      <form class="d-flex flex-wrap gap-2 pt-2" @submit.prevent="addTag">
        <Input v-model="draft" placeholder="Add tag..." aria-label="New tag" style="max-width: 14rem" />
        <Button type="submit" size="sm" variant="outline">
          <Plus :size="14" aria-hidden="true" />
          Add tag
        </Button>
      </form>
    </section>

    <section class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
      <h2 class="h6 mb-0">Status badges</h2>
      <div class="d-flex flex-wrap gap-2">
        <Badge variant="default">Production</Badge>
        <Badge variant="secondary">Verified</Badge>
        <Badge variant="outline">Scheduled</Badge>
        <Badge variant="destructive">Degraded</Badge>
      </div>
    </section>
  </main>
</template>
