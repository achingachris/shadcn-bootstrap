<script setup lang="ts">
import { BarChart3, Blocks, BookOpen, Building, Lock, Rocket, Workflow } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarContent,
  NavbarToggle,
} from "@/components/ui/navbar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const panel = { width: "min(40rem, calc(100vw - 2rem))" };

// Each panel link: an icon, a title and a line of description.
const product = [
  { href: "#", icon: Rocket, title: "Launch", description: "Ship a project without a setup guide." },
  { href: "#", icon: BarChart3, title: "Analytics", description: "See who uses what, without a second tool." },
  { href: "#", icon: Workflow, title: "Automations", description: "Hand the next step to a teammate." },
];

const solutions = [
  { href: "#", icon: Building, title: "Enterprise", description: "Roles, SSO, and an audit log." },
  { href: "#", icon: Blocks, title: "Agencies", description: "One login, a workspace per client." },
  { href: "#", icon: Lock, title: "Security", description: "Encryption, sessions, and export." },
  { href: "#", icon: BookOpen, title: "Docs", description: "Guides written for the person shipping it." },
];

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <Navbar expand="lg" aria-label="Main">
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
      <NavigationMenu aria-label="Primary">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Product</NavigationMenuTrigger>
            <NavigationMenuContent class="md:grid-cols-2" :style="panel">
              <NavigationMenuLink href="#" class="align-items-start" style="grid-row: span 3; background: var(--muted)">
                <span class="fw-medium mb-2">Acme Platform</span>
                <span class="fg-3 lh-sm">Projects, docs, and billing in one workspace.</span>
              </NavigationMenuLink>
              <NavigationMenuLink
                v-for="item in product"
                :key="item.title"
                :href="item.href"
                class="flex-row align-items-start gap-3"
              >
                <component :is="item.icon" />
                <span>
                  <span class="d-block fw-medium lh-1">{{ item.title }}</span>
                  <span class="d-block mt-1 fg-3">{{ item.description }}</span>
                </span>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Solutions</NavigationMenuTrigger>
            <NavigationMenuContent class="md:grid-cols-2" :style="panel">
              <NavigationMenuLink
                v-for="item in solutions"
                :key="item.title"
                :href="item.href"
                class="flex-row align-items-start gap-3"
              >
                <component :is="item.icon" />
                <span>
                  <span class="d-block fw-medium lh-1">{{ item.title }}</span>
                  <span class="d-block mt-1 fg-3">{{ item.description }}</span>
                </span>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#" class="navigation-menu-trigger">Pricing</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#" class="navigation-menu-trigger" active>Docs</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </NavbarContent>
    <NavbarActions>
      <Button variant="outline" size="sm" as="a" href="#">Log in</Button>
      <Button size="sm" as="a" href="#">Sign up</Button>
    </NavbarActions>
  </Navbar>
</template>
