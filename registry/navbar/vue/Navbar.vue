<script setup lang="ts">
import { provide, useId } from "vue";
import { navbarExpandClass, navbarKey, type NavbarExpand } from "./utils";

// A site header on Bootstrap's .navbar. Below the `expand` breakpoint (a container query on the
// navbar's own width) NavbarContent is a drawer that NavbarToggle opens (Bootstrap's Drawer plugin,
// data-bs-toggle="drawer"); from the breakpoint up, Bootstrap lays it out inline.
// `sticky`: stays on top while the page scrolls, translucent with a blur.
const props = withDefaults(defineProps<{ expand?: NavbarExpand; sticky?: boolean }>(), { expand: "md", sticky: false });
// useId() can hold characters that are not valid in a selector; the id is used as one in data-bs-target.
const id = `navbar-${useId().replace(/[^\w-]/g, "")}`;
provide(navbarKey, { id });
</script>

<template>
  <nav data-slot="navbar" :class="['navbar', navbarExpandClass(props.expand), { 'navbar-sticky': props.sticky }]">
    <div data-slot="navbar-container" class="container-fluid">
      <slot />
    </div>
  </nav>
</template>
