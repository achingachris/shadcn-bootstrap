<script setup lang="ts">
import { computed, ref } from "vue";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const options = [
  { id: "swiss", label: "Swiss / minimal" },
  { id: "bento", label: "Bento cards" },
  { id: "editorial", label: "Editorial type" },
  { id: "dense", label: "Dense dashboard" },
] as const;

type OptionId = (typeof options)[number]["id"];

const votes = ref<Record<OptionId, number>>({ swiss: 48, bento: 22, editorial: 19, dense: 11 });
const choice = ref<OptionId | null>(null);
const voted = ref(false);

const total = computed(() => Object.values(votes.value).reduce((a, b) => a + b, 0));
const percent = (id: OptionId) => Math.round((votes.value[id] / total.value) * 100);

function submit() {
  if (!choice.value) return;
  votes.value = { ...votes.value, [choice.value]: votes.value[choice.value] + 1 };
  voted.value = true;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 32rem">
    <header class="mb-4">
      <p class="fg-3 small mb-1">Team poll · {{ total }} votes</p>
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Which look should the next block set lean into?</h1>
    </header>

    <form v-if="!voted" class="d-flex flex-column gap-3" @submit.prevent="submit">
      <div role="radiogroup" aria-label="Poll options" class="d-flex flex-column gap-2">
        <label
          v-for="opt in options"
          :key="opt.id"
          class="border px-3 py-3 d-flex align-items-center gap-3"
          :style="{
            borderRadius: 'var(--radius)',
            borderColor: choice === opt.id ? 'var(--foreground)' : undefined,
            cursor: 'pointer',
          }"
        >
          <input v-model="choice" type="radio" class="radio" name="poll" :value="opt.id">
          <span class="fw-medium">{{ opt.label }}</span>
        </label>
      </div>
      <Button type="submit" :disabled="!choice" class="align-self-start">Submit vote</Button>
    </form>
    <div v-else class="d-flex flex-column gap-3" aria-live="polite">
      <div v-for="opt in options" :key="opt.id">
        <div class="d-flex justify-content-between gap-2 mb-1">
          <span class="fw-medium">{{ opt.label }}{{ choice === opt.id ? " · your vote" : "" }}</span>
          <span class="fg-3 small" style="font-variant-numeric: tabular-nums">{{ percent(opt.id) }}%</span>
        </div>
        <div :class="$style.bar" aria-hidden="true">
          <div :class="$style.fill" :style="{ width: `${percent(opt.id)}%` }" />
        </div>
        <Progress :value="percent(opt.id)" class="visually-hidden" :aria-label="`${opt.label}: ${percent(opt.id)} percent`" />
      </div>
      <Button type="button" variant="outline" class="align-self-start" @click="voted = false">
        Change vote
      </Button>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .bar {
    height: 0.5rem;
    border-radius: 999px;
    background: var(--muted);
    overflow: hidden;
  }

  .fill {
    height: 100%;
    background: var(--foreground);
    transition: width 200ms ease;
  }

  @media (prefers-reduced-motion: reduce) {
    .fill {
      transition: none;
    }
  }
}
</style>
