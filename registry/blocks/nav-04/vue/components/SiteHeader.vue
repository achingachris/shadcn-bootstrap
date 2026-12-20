<script setup lang="ts">
import { Search } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
          <NavbarLink href="#" active>Docs</NavbarLink>
        </NavbarItem>
        <NavbarItem>
          <NavbarLink href="#">Components</NavbarLink>
        </NavbarItem>
        <NavbarItem>
          <NavbarLink href="#">Blocks</NavbarLink>
        </NavbarItem>
      </NavbarNav>
      <form :class="$style.search" role="search" action="#">
        <Search aria-hidden="true" />
        <Input type="search" placeholder="Search docs" aria-label="Search docs" />
      </form>
    </NavbarContent>
    <NavbarActions>
      <Button size="sm" as="a" href="#">Sign up</Button>
    </NavbarActions>
  </Navbar>
</template>

<style module>
@layer custom {
  .search {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
  }

  .search svg {
    position: absolute;
    inset-inline-start: 0.75rem;
    top: 50%;
    width: 1rem;
    height: 1rem;
    color: var(--muted-foreground);
    pointer-events: none;
    translate: 0 -50%;
  }

  .search :global(.form-control) {
    padding-inline-start: 2.25rem;
  }

  @container (width >= 768px) {
    .search {
      width: 18rem;
      margin-inline-start: auto;
    }
  }
}
</style>
