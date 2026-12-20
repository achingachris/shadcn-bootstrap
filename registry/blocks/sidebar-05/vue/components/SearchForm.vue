<script setup lang="ts">
import { Search } from "@lucide/vue";
import { Label } from "@/components/ui/label";
import { SidebarGroup, SidebarGroupContent, SidebarInput } from "@/components/ui/sidebar";

// Attributes given to SearchForm (action, @submit) fall through to the <form>.
</script>

<template>
  <form>
    <SidebarGroup class="py-0">
      <SidebarGroupContent class="position-relative">
        <Label for="search" class="visually-hidden">Search</Label>
        <SidebarInput id="search" placeholder="Search the docs..." class="ps-9" />
        <Search
          :size="16"
          class="pe-none position-absolute top-50 translate-middle-y opacity-50 user-select-none"
          style="inset-inline-start: 0.5rem"
        />
      </SidebarGroupContent>
    </SidebarGroup>
  </form>
</template>
