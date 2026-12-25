<script setup lang="ts">
import { GalleryVerticalEnd } from "@lucide/vue";
import SignupForm from "@/components/SignupForm.vue";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";
</script>

<template>
  <Row :gutter="0" class="min-vh-100">
    <Col :span="12" :lg="6" class="d-flex flex-column gap-5 p-7 md:p-11">
      <div class="d-flex justify-content-center gap-3 md:justify-content-start">
        <a href="#" class="d-flex align-items-center gap-3 fw-medium fg-body text-decoration-none">
          <div
            class="d-flex align-items-center justify-content-center rounded-5 bg-primary fg-contrast-primary"
            style="width: 1.5rem; height: 1.5rem"
          >
            <GalleryVerticalEnd :size="16" />
          </div>
          Acme Inc.
        </a>
      </div>
      <div class="d-flex flex-grow-1 align-items-center justify-content-center">
        <div class="w-100" style="max-width: 20rem">
          <SignupForm />
        </div>
      </div>
    </Col>
    <Col :lg="6" class="position-relative d-none lg:d-block bg-2">
      <Image
        src="/placeholder.svg"
        alt="Image"
        :class="`position-absolute top-0 start-0 w-100 h-100 object-fit-cover ${$style.cover}`"
      />
    </Col>
  </Row>
</template>

<style module>
/* The cover image is dimmed and grayed in dark mode, like shadcn's dark:brightness-[0.2] dark:grayscale. */
@layer custom {
  :global([data-bs-theme="dark"]) .cover {
    filter: brightness(0.2) grayscale(1);
  }

  @media (prefers-color-scheme: dark) {
    :global(:root:not([data-bs-theme="light"])) .cover {
      filter: brightness(0.2) grayscale(1);
    }
  }
}
</style>
