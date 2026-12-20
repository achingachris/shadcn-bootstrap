<script setup lang="ts">
import { ref } from "vue";
import { Pause, Play } from "@lucide/vue";
import { Col, Row } from "@/components/ui/grid";

const playing = ref(false);
</script>

<template>
  <section class="px-7 py-11">
    <Row :gutter="5" class="align-items-stretch">
      <Col :span="12" :lg="7">
        <div :class="$style.stage" :data-playing="playing ? '' : undefined">
          <div :class="$style.poster" />
          <button
            type="button"
            :class="$style.play"
            :aria-pressed="playing"
            :aria-label="playing ? 'Pause the film' : 'Play the film'"
            @click="playing = !playing"
          >
            <Pause v-if="playing" />
            <Play v-else />
            <span>{{ playing ? "Pause" : "Play" }}</span>
          </button>
        </div>
      </Col>
      <Col :span="12" :lg="5">
        <div class="d-flex flex-column justify-content-between gap-4 h-100 py-2">
          <p class="fg-3 small mb-0">{{ playing ? "Playing, 0:18" : "1 min 12 sec" }}</p>
          <blockquote class="mb-0" style="font-size: 1.75rem; letter-spacing: -0.03em; line-height: 1.2">
            We moved the review onto the project. The Monday meeting is gone.
          </blockquote>
          <p class="mb-0">
            Amina Okonkwo
            <span class="d-block fg-3 small">Product, Northwind</span>
          </p>
        </div>
      </Col>
    </Row>
  </section>
</template>

<style module>
@layer custom {
  .stage {
    position: relative;
    display: flex;
    align-items: flex-end;
    min-height: 24rem;
    overflow: hidden;
    background: var(--foreground);
    border-radius: calc(var(--radius) + 8px);
  }

  .poster {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 30% 40%, color-mix(in oklch, var(--background) 28%, transparent), transparent 46%),
      radial-gradient(circle at 72% 68%, color-mix(in oklch, var(--background) 16%, transparent), transparent 42%);
    transition: transform 12s linear;
  }

  .stage[data-playing] .poster {
    transform: scale(1.08);
  }

  .play {
    position: relative;
    display: inline-flex;
    gap: 0.5rem;
    align-items: center;
    margin: 1.25rem;
    padding: 0.7rem 1rem;
    color: var(--foreground);
    cursor: pointer;
    background: var(--background);
    border: 0;
    border-radius: 999px;
    transition: transform 180ms ease;
  }

  .play:hover {
    transform: translateY(-1px);
  }

  .play:focus-visible {
    outline: 2px solid var(--background);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    .poster,
    .play {
      transition: none;
    }
  }
}
</style>
