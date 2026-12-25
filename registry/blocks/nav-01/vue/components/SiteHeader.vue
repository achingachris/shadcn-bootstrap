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

withDefaults(defineProps<{ floating?: boolean }>(), { floating: false });

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <Navbar expand="md" aria-label="Main" :class="{ 'navbar-floating': floating }">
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
      Acme Inc
    </NavbarBrand>
    <NavbarContent heading="Acme Inc">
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
        <NavbarItem>
          <NavbarLink href="#">Blog</NavbarLink>
        </NavbarItem>
      </NavbarNav>
    </NavbarContent>
    <NavbarActions>
      <Button variant="outline" size="sm" as="a" href="#">Log in</Button>
      <Button size="sm" as="a" href="#">Sign up</Button>
    </NavbarActions>
  </Navbar>
</template>
