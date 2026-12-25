<script setup lang="ts">
import { ref } from "vue";
import { X } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarLink, NavbarNav } from "@/components/ui/navbar";

const open = ref(true);
</script>

<template>
  <div class="d-flex min-vh-100 flex-column">
    <div
      v-if="open"
      class="d-flex align-items-center justify-content-center gap-3 border-bottom px-4 py-2 fs-sm"
      role="region"
      aria-label="Announcement"
    >
      <p class="mb-0 text-center">Workspace roles are in beta. <a href="#">Read the notes</a></p>
      <Button variant="ghost" size="icon-sm" class="flex-shrink-0" aria-label="Dismiss announcement" @click="open = false">
        <X />
      </Button>
    </div>
    <Navbar expand="always" aria-label="Main">
      <NavbarBrand href="#">Acme</NavbarBrand>
      <NavbarContent heading="Acme">
        <NavbarNav>
          <NavbarItem>
            <NavbarLink href="#" active>Product</NavbarLink>
          </NavbarItem>
          <NavbarItem>
            <NavbarLink href="#">Pricing</NavbarLink>
          </NavbarItem>
        </NavbarNav>
      </NavbarContent>
    </Navbar>
    <main class="p-7">
      <p class="fg-3 mb-0" style="max-width: 36rem">
        The bar sits above the navbar and leaves when it is dismissed. It is a region, so it has a name.
      </p>
    </main>
  </div>
</template>
