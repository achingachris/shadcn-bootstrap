<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Footer, FooterBottom, FooterCopyright, FooterLink, FooterList } from "@/components/ui/footer";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const sent = ref(false);

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <Footer>
    <div class="d-flex flex-column lg:flex-row align-items-start justify-content-between gap-4 p-4">
      <div style="max-width: 20rem">
        <p class="fw-semibold mb-1">The Monday letter</p>
        <p class="fg-3 mb-0">Once a month. No product pitches.</p>
      </div>
      <p v-if="sent" class="mb-0">You are on the list.</p>
      <form v-else class="d-flex flex-column gap-3" style="min-width: min(100%, 22rem)" @submit.prevent="sent = true">
        <Field>
          <FieldLabel for="footer-letter">Email</FieldLabel>
          <Input id="footer-letter" type="email" required autocomplete="email" placeholder="amina@acme.com" />
        </Field>
        <Button type="submit" class="align-self-start">Subscribe</Button>
      </form>
    </div>
    <FooterBottom>
      <FooterCopyright>© 2026 Acme Inc.</FooterCopyright>
      <FooterList>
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
