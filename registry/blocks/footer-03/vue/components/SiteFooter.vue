<script setup lang="ts">
import { Footer, FooterBottom, FooterBrand, FooterCopyright, FooterLink, FooterList } from "@/components/ui/footer";

const links = ["Product", "Pricing", "Journal", "Contact"];

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <Footer>
    <FooterBottom>
      <FooterBrand>
        <a href="#" class="fw-semibold fg-body text-decoration-none">Acme</a>
      </FooterBrand>
      <FooterList>
        <li v-for="link in links" :key="link">
          <FooterLink href="#">{{ link }}</FooterLink>
        </li>
      </FooterList>
      <FooterCopyright>© 2026 Acme Inc.</FooterCopyright>
    </FooterBottom>
  </Footer>
</template>
