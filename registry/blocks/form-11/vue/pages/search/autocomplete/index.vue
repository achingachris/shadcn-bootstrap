<script setup lang="ts">
import { computed, ref } from "vue";
import { Search } from "@lucide/vue";

import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";

const catalog = [
  { group: "Components", items: ["Button", "Calendar", "Combobox", "Date picker", "Field", "Input"] },
  { group: "Blocks", items: ["Login form", "Dashboard chart", "Sidebar nav", "Settings profile"] },
  { group: "Docs", items: ["Installation", "Theming", "Bootstrap coverage", "Charts guide"] },
];

// The text before, inside and after the first match, or null when nothing matches.
function highlight(text: string, query: string) {
  if (!query) return null;
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index < 0) return null;
  return {
    before: text.slice(0, index),
    match: text.slice(index, index + query.length),
    after: text.slice(index + query.length),
  };
}

const query = ref("");
const active = ref<string | null>(null);
const trimmed = computed(() => query.value.trim());

const groups = computed(() => {
  const q = trimmed.value.toLowerCase();
  return catalog
    .map((group) => ({
      ...group,
      items: group.items
        .filter((item) => !q || item.toLowerCase().includes(q))
        .map((item) => ({ label: item, parts: highlight(item, trimmed.value) })),
    }))
    .filter((group) => group.items.length > 0);
});

function onInput(value: string | number | undefined) {
  query.value = String(value ?? "");
  active.value = null;
}

function choose(item: string) {
  active.value = item;
  query.value = item;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style="max-width: 32rem">
    <header>
      <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Autocomplete</h1>
      <p class="fg-3 mb-0">Suggestions group by type and highlight the match.</p>
    </header>

    <div class="position-relative">
      <InputGroup>
        <InputGroupAddon>
          <Search :size="14" aria-hidden="true" />
        </InputGroupAddon>
        <Input
          aria-label="Search catalog"
          aria-autocomplete="list"
          aria-controls="suggest-list"
          placeholder="Search components, blocks, docs"
          :model-value="query"
          @update:model-value="onInput"
        />
      </InputGroup>

      <div
        v-if="trimmed"
        id="suggest-list"
        role="listbox"
        class="border mt-2 p-2"
        style="border-radius: var(--radius)"
      >
        <p v-if="groups.length === 0" class="small fg-3 mb-0 px-2 py-2">No matches for "{{ trimmed }}".</p>
        <template v-else>
          <div v-for="group in groups" :key="group.group" class="mb-2">
            <p class="small fg-3 text-uppercase px-2 mb-1" style="letter-spacing: 0.06em">
              {{ group.group }}
            </p>
            <ul class="list-unstyled mb-0">
              <li v-for="item in group.items" :key="item.label">
                <button
                  type="button"
                  role="option"
                  :aria-selected="active === item.label"
                  :class="['w-100 text-start border-0 py-2 px-2', active === item.label ? 'bg-1' : 'bg-transparent']"
                  style="border-radius: var(--radius); cursor: pointer"
                  @click="choose(item.label)"
                >
                  <template v-if="item.parts">{{ item.parts.before }}<mark class="bg-subtle-warning px-0">{{ item.parts.match }}</mark>{{ item.parts.after }}</template>
                  <template v-else>{{ item.label }}</template>
                </button>
              </li>
            </ul>
          </div>
        </template>
      </div>
    </div>

    <p v-if="active" class="small mb-0" role="status">
      Selected: <span class="fw-medium">{{ active }}</span>
    </p>
  </main>
</template>
