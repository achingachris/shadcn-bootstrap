<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { ChevronLeft, ChevronRight } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";

const images = [
  { src: "/placeholder.svg", alt: "Studio desk with morning light", caption: "Desk · morning" },
  { src: "/placeholder.svg", alt: "Shelf of sample packaging", caption: "Packaging wall" },
  { src: "/placeholder.svg", alt: "Team reviewing print proofs", caption: "Proof review" },
  { src: "/placeholder.svg", alt: "Storefront window display", caption: "Window display" },
];

function openLightbox() {
  const el = document.getElementById("overlay-23-lightbox");
  if (!el) return;
  import("bootstrap").then(({ Dialog: BsDialog }) => {
    BsDialog.getOrCreateInstance(el).show();
  });
}

const index = ref(0);
const current = computed(() => images[index.value]);

function prev() {
  index.value = (index.value - 1 + images.length) % images.length;
}

function next() {
  index.value = (index.value + 1) % images.length;
}

function open(imageIndex: number) {
  index.value = imageIndex;
  openLightbox();
}

// Arrow keys move between stills while the lightbox is open.
function onKey(event: KeyboardEvent) {
  const dialog = document.getElementById("overlay-23-lightbox");
  if (!dialog?.hasAttribute("open")) return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    next();
  }
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    prev();
  }
}

onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => window.removeEventListener("keydown", onKey));
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 52rem">
      <p class="fg-3 small mb-2">Gallery · Spring shoot</p>
      <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Campaign stills</h1>
      <p class="fg-3 mb-5">Open any image. Use arrow keys inside the lightbox.</p>

      <Row :gutter="3">
        <Col v-for="(image, imageIndex) in images" :key="image.caption" :span="6" :md="3">
          <button type="button" :class="$style.thumb" @click="open(imageIndex)">
            <Image fluid :src="image.src" :alt="image.alt" class="w-100 h-100" style="object-fit: cover" />
          </button>
          <p class="small fg-3 mt-2 mb-0">{{ image.caption }}</p>
        </Col>
      </Row>

      <Dialog id="overlay-23-lightbox">
        <DialogContent class="dialog-lg" style="width: min(100%, 40rem)">
          <DialogHeader>
            <DialogTitle>{{ current.caption }}</DialogTitle>
            <DialogDescription>Image {{ index + 1 }} of {{ images.length }}. Arrow keys move between stills.</DialogDescription>
          </DialogHeader>
          <div :class="$style.stage">
            <Image fluid :src="current.src" :alt="current.alt" :class="$style.stageImg" />
          </div>
          <div class="d-flex align-items-center justify-content-between gap-2">
            <Button type="button" size="sm" variant="outline" aria-label="Previous image" @click="prev">
              <ChevronLeft :size="15" aria-hidden="true" />
              Prev
            </Button>
            <div :class="$style.thumbs" role="tablist" aria-label="Thumbnails">
              <button
                v-for="(image, imageIndex) in images"
                :key="image.caption"
                type="button"
                :class="$style.thumbMini"
                :aria-label="image.caption"
                :aria-current="imageIndex === index || undefined"
                @click="index = imageIndex"
              >
                <Image fluid :src="image.src" alt="" class="w-100 h-100" style="object-fit: cover" />
              </button>
            </div>
            <Button type="button" size="sm" variant="outline" aria-label="Next image" @click="next">
              Next
              <ChevronRight :size="15" aria-hidden="true" />
            </Button>
          </div>
          <div class="d-flex justify-content-end">
            <DialogClose :as="Button" type="button" variant="ghost" size="sm">Close</DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .thumb {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) + 2px);
    background: color-mix(in oklch, var(--foreground) 6%, transparent);
    padding: 0;
    overflow: hidden;
  }

  .thumb:focus-visible {
    outline: 2px solid var(--foreground);
    outline-offset: 2px;
  }

  .stage {
    display: grid;
    place-items: center;
    min-height: 16rem;
    background: color-mix(in oklch, var(--foreground) 4%, transparent);
    border-radius: calc(var(--radius) + 2px);
  }

  .stageImg {
    max-width: 100%;
    max-height: min(50vh, 22rem);
    object-fit: contain;
  }

  .thumbs {
    display: flex;
    gap: 0.5rem;
    overflow-x: auto;
    padding-block: 0.25rem;
  }

  .thumbMini {
    width: 3.5rem;
    height: 2.75rem;
    object-fit: cover;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 0;
    opacity: 0.65;
    background: transparent;
  }

  .thumbMini[aria-current="true"] {
    opacity: 1;
    outline: 2px solid var(--foreground);
    outline-offset: 1px;
  }
}
</style>
