<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

import { Button } from "@/components/ui/button";
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarLink,
  NavbarNav,
  NavbarToggle,
} from "@/components/ui/navbar";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).

// Clear over the hero; solid once the page has scrolled past the first 24px.
const solid = ref(false);
const onScroll = () => {
  solid.value = window.scrollY > 24;
};

onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});

onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
  <Navbar expand="md" aria-label="Main" :class="[$style.bar, { [$style.solid]: solid }]">
    <NavbarToggle />
    <NavbarBrand href="#">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M7 2h10" />
        <path d="M5 6h14" />
        <rect width="18" height="12" x="3" y="10" rx="2" />
      </svg>
      Acme
    </NavbarBrand>
    <NavbarContent heading="Acme">
      <NavbarNav>
        <NavbarItem>
          <NavbarLink href="#" active>Product</NavbarLink>
        </NavbarItem>
        <NavbarItem>
          <NavbarLink href="#">Stories</NavbarLink>
        </NavbarItem>
        <NavbarItem>
          <NavbarLink href="#">Pricing</NavbarLink>
        </NavbarItem>
      </NavbarNav>
    </NavbarContent>
    <NavbarActions>
      <Button variant="ghost" size="sm" :class="$style.ghost" as="a" href="#">Log in</Button>
      <Button size="sm" as="a" href="#">Start free</Button>
    </NavbarActions>
  </Navbar>
</template>

<style module>
@layer custom {
  .bar {
    position: fixed;
    inset-inline: 0;
    inset-block-start: 0;
    z-index: 20;
    background-color: transparent;
    border-block-end-color: transparent;
    color: white;
    transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease;
  }

  .bar :global(.navbar-brand),
  .bar :global(.navbar-nav) :global(.nav-link),
  .bar :global(.navbar-toggler) {
    color: white;
  }

  .bar :global(.navbar-nav) :global(.nav-link:hover) {
    color: white;
    background-color: rgb(255 255 255 / 14%);
  }

  .bar :global(.btn).ghost {
    color: white;
  }

  .bar :global(.btn).ghost:hover {
    background-color: rgb(255 255 255 / 14%);
  }

  .solid {
    background-color: color-mix(in oklch, var(--background) 92%, transparent);
    border-block-end-color: var(--border);
    color: var(--foreground);
  }

  .solid :global(.navbar-brand),
  .solid :global(.navbar-nav) :global(.nav-link),
  .solid :global(.navbar-toggler),
  .solid :global(.btn).ghost {
    color: var(--foreground);
  }

  .solid :global(.navbar-nav) :global(.nav-link:hover),
  .solid :global(.btn).ghost:hover {
    color: var(--foreground);
    background-color: var(--accent);
  }

  @media (prefers-reduced-motion: reduce) {
    .bar {
      transition: none;
    }
  }
}
</style>
