<script setup lang="ts">
import { Footer, FooterBottom, FooterCopyright, FooterLink, FooterList } from "@/components/ui/footer";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <Footer class="footer-floating">
    <FooterBottom>
      <FooterCopyright>© 2026 Acme Inc.</FooterCopyright>
      <FooterList>
        <li>
          <FooterLink href="#">Docs</FooterLink>
        </li>
        <li>
          <FooterLink href="#">Blog</FooterLink>
        </li>
        <li>
          <FooterLink href="#">Privacy</FooterLink>
        </li>
        <li>
          <FooterLink href="#">Terms</FooterLink>
        </li>
      </FooterList>
    </FooterBottom>
  </Footer>
</template>
