<script setup lang="ts">
import { useNavbar } from "./utils";

const { id } = useNavbar();
</script>

<!-- Opens the drawer below the expand breakpoint; hidden from it up. Slot content replaces the menu icon. -->
<template>
  <button
    type="button"
    data-slot="navbar-toggle"
    data-bs-toggle="offcanvas"
    :data-bs-target="`#${id}`"
    :aria-controls="id"
    aria-haspopup="dialog"
    aria-label="Toggle navigation"
    class="btn btn-text btn-icon navbar-toggler"
  >
    <slot>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16" /><path d="M4 18h16" /><path d="M4 6h16" /></svg>
    </slot>
  </button>
</template>
