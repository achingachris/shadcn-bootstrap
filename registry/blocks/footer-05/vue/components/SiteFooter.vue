<script setup lang="ts">
import {
  Footer,
  FooterBottom,
  FooterContent,
  FooterCopyright,
  FooterGroup,
  FooterGroupLabel,
  FooterLink,
  FooterList,
  FooterNav,
} from "@/components/ui/footer";

const groups = [
  { label: "Product", links: ["Overview", "Pricing", "Changelog", "Roadmap", "Security", "Status"] },
  { label: "Company", links: ["About", "Journal", "Careers", "Press", "Contact"] },
  { label: "Resources", links: ["Docs", "Guides", "Customers", "Support"] },
  { label: "Legal", links: ["Privacy", "Terms", "DPA", "Cookies"] },
];

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <Footer>
    <FooterContent>
      <!-- aria-label replaces FooterNav's default "Footer". -->
      <FooterNav aria-label="Sitemap">
        <FooterGroup v-for="group in groups" :key="group.label">
          <FooterGroupLabel>{{ group.label }}</FooterGroupLabel>
          <FooterList>
            <li v-for="link in group.links" :key="link">
              <FooterLink href="#">{{ link }}</FooterLink>
            </li>
          </FooterList>
        </FooterGroup>
      </FooterNav>
    </FooterContent>
    <FooterBottom>
      <FooterCopyright>© 2026 Acme Inc.</FooterCopyright>
    </FooterBottom>
  </Footer>
</template>
