<script setup lang="ts">
import { ref, type Component } from "vue";
import { MapPin, Play, Quote } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";

type EmbedKind = "video" | "map" | "post";

const embeds: {
  id: EmbedKind;
  title: string;
  blurb: string;
  cta: string;
  icon: Component;
}[] = [
  {
    id: "video",
    title: "Conference talk",
    blurb: "Loads a third-party player only after you ask. Saves data and avoids tracking until then.",
    cta: "Load video",
    icon: Play,
  },
  {
    id: "map",
    title: "Studio location",
    blurb: "The map tile set stays unloaded until you need directions.",
    cta: "Load map",
    icon: MapPin,
  },
  {
    id: "post",
    title: "Linked post",
    blurb: "Social embeds pull scripts. A static preview keeps the page quiet until you opt in.",
    cta: "Load post",
    icon: Quote,
  },
];

const loaded = ref<Record<EmbedKind, boolean>>({
  video: false,
  map: false,
  post: false,
});

function load(id: EmbedKind) {
  loaded.value = { ...loaded.value, [id]: true };
}
</script>

<template>
  <section class="px-7 py-11">
    <div class="mx-auto d-flex flex-column gap-5" style="max-width: 64rem">
      <header style="max-width: 40rem">
        <Badge variant="outline" class="mb-2">Privacy</Badge>
        <h1 class="h2 mb-2" style="letter-spacing: -0.03em">Embeds on click</h1>
        <p class="fg-3 mb-0">
          Video, map, and post previews stay local until the reader chooses to load the remote frame.
        </p>
      </header>

      <Row :gutter="4">
        <Col v-for="embed in embeds" :key="embed.id" :span="12" :lg="4">
          <article class="d-flex flex-column gap-3 h-100">
            <h2 class="h5 mb-0">{{ embed.title }}</h2>
            <div :class="$style.embed">
              <div v-if="loaded[embed.id]" :class="$style.loaded" role="status">
                <div>
                  <component :is="embed.icon" class="mb-2" aria-hidden="true" />
                  <p class="mb-0">{{ embed.title }} would render here. This demo keeps the network quiet.</p>
                </div>
              </div>
              <template v-else>
                <Image fluid src="/placeholder.svg" alt="" />
                <div :class="$style.curtain">
                  <p>{{ embed.blurb }}</p>
                  <Button type="button" @click="load(embed.id)">
                    <component :is="embed.icon" :size="16" aria-hidden="true" />
                    {{ embed.cta }}
                  </Button>
                </div>
              </template>
            </div>
          </article>
        </Col>
      </Row>
    </div>
  </section>
</template>

<style module>
@layer custom {
  .embed {
    position: relative;
    overflow: hidden;
    border: 1px solid var(--border);
    background: var(--background);
    aspect-ratio: 16 / 9;
  }

  .embed img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .curtain {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-end;
    gap: 0.75rem;
    padding: 1.25rem;
    background: color-mix(in oklab, var(--foreground) 45%, transparent);
    color: var(--background);
  }

  .curtain p {
    margin: 0;
    max-width: 28rem;
  }

  .curtain :is(button) {
    --bs-btn-color: var(--foreground);
    --bs-btn-bg: var(--background);
    --bs-btn-border-color: var(--background);
    --bs-btn-hover-color: var(--foreground);
    --bs-btn-hover-bg: color-mix(in oklab, var(--background) 90%, var(--foreground));
    --bs-btn-hover-border-color: var(--background);
  }

  .loaded {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    padding: 1.5rem;
    text-align: center;
  }
}
</style>
