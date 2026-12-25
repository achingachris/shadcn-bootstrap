<script setup lang="ts">
import { computed, ref } from "vue";
import { Search } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const terms = [
  { term: "Accent", definition: "A single color used for emphasis. Prefer one accent per surface." },
  { term: "Bridge", definition: "The map from shadcn tokens onto Bootstrap's --bs-* variables." },
  { term: "Cascade layer", definition: "Bootstrap 6's layer order. Custom styles sit in @layer custom." },
  { term: "Figure", definition: "An image with a caption that can stand in a table of figures." },
  { term: "Glyph", definition: "A single character shape in a font; not the same as a code point." },
  { term: "Hairline", definition: "A 1px rule used to divide sections without a filled card." },
  { term: "Measure", definition: "The line length of a reading column, usually 60 to 75 characters." },
  { term: "Prose", definition: "Bootstrap's .prose class for long-form HTML without per-tag classes." },
  { term: "Radius", definition: "Corner rounding from the theme. Keep it consistent across controls." },
  { term: "Token", definition: "A named design value (color, radius, font) rather than a raw hex or rem." },
];

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const query = ref("");
const letter = ref<string | null>(null);

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return terms.filter((entry) => {
    const matchesQuery =
      !q || entry.term.toLowerCase().includes(q) || entry.definition.toLowerCase().includes(q);
    const matchesLetter = !letter.value || entry.term[0]?.toUpperCase() === letter.value;
    return matchesQuery && matchesLetter;
  });
});

const present = new Set(terms.map((entry) => entry.term[0]?.toUpperCase()));

function toggleLetter(char: string) {
  letter.value = letter.value === char ? null : char;
}
</script>

<template>
  <section class="px-7 py-11">
    <div class="mx-auto d-flex flex-column gap-5" style="max-width: 44rem">
      <header>
        <h1 class="h2 mb-2" style="letter-spacing: -0.03em">Glossary</h1>
        <p class="fg-3 mb-0">Search the list, or jump by letter. Empty letters stay disabled.</p>
      </header>

      <Field>
        <FieldLabel for="glossary-search">Search terms</FieldLabel>
        <div class="position-relative">
          <Search :size="16" class="position-absolute top-50 translate-middle-y ms-3 fg-3" aria-hidden="true" />
          <Input
            id="glossary-search"
            v-model="query"
            placeholder="Accent, measure, token…"
            class="ps-9"
            style="padding-inline-start: 2.5rem"
          />
        </div>
      </Field>

      <nav aria-label="A to Z index">
        <ul class="list-unstyled d-flex flex-wrap gap-1 mb-0">
          <li v-for="char in alphabet" :key="char">
            <Button
              type="button"
              size="sm"
              :variant="letter === char ? 'default' : 'outline'"
              :disabled="!present.has(char)"
              :aria-pressed="letter === char"
              @click="toggleLetter(char)"
            >
              {{ char }}
            </Button>
          </li>
        </ul>
      </nav>

      <Separator />

      <p v-if="filtered.length === 0" class="fg-3 mb-0" role="status">No terms match that search.</p>
      <dl v-else class="d-flex flex-column gap-4 mb-0">
        <div v-for="entry in filtered" :key="entry.term" class="border-bottom pb-4">
          <dt class="fw-semibold mb-1">{{ entry.term }}</dt>
          <dd class="mb-0 fg-3">{{ entry.definition }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
