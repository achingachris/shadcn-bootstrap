<script setup lang="ts">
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
</script>

<template>
  <div :class="$style.centered">
    <Navbar expand="md" aria-label="Main">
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
            <NavbarLink href="#">Pricing</NavbarLink>
          </NavbarItem>
          <NavbarItem>
            <NavbarLink href="#">Docs</NavbarLink>
          </NavbarItem>
        </NavbarNav>
      </NavbarContent>
      <NavbarActions>
        <Button variant="ghost" size="sm" as="a" href="#">Log in</Button>
        <Button size="sm" as="a" href="#">Sign up</Button>
      </NavbarActions>
    </Navbar>
  </div>
</template>

<style module>
/* Center the brand once the navbar is wide enough to show its links. Below that, Bootstrap's drawer layout stays as it is. */
@layer custom {
  @container (width >= 768px) {
    .centered :global(.container-fluid) {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
    }

    .centered :global(.navbar-content) {
      grid-column: 1;
      grid-row: 1;
      justify-self: start;
    }

    .centered :global(.navbar-brand) {
      grid-column: 2;
      grid-row: 1;
      margin: 0;
    }

    .centered :global(.navbar-actions) {
      grid-column: 3;
      grid-row: 1;
      justify-self: end;
      margin: 0;
    }
  }
}
</style>
