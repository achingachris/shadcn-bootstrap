<script setup lang="ts">
import { Search } from "@lucide/vue";

import { Label } from "@/components/ui/label";
import { SidebarInput } from "@/components/ui/sidebar";

// Attributes given to <SearchForm> (a class, a submit listener) fall through to the <form>, as React's props do.
</script>

<template>
  <form>
    <div class="position-relative">
      <Label for="search" class="visually-hidden">Search</Label>
      <SidebarInput id="search" placeholder="Type to search..." class="ps-8" style="height: 2rem" />
      <Search
        :size="16"
        class="pe-none position-absolute top-50 translate-middle-y opacity-50 user-select-none"
        style="inset-inline-start: 0.5rem"
      />
    </div>
  </form>
</template>
