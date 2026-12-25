<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
</script>

<template>
  <header class="d-flex flex-shrink-0 align-items-center gap-3 border-bottom" style="height: var(--header-height)">
    <div class="d-flex w-100 align-items-center gap-1 px-5 lg:gap-3 lg:px-7">
      <SidebarTrigger style="margin-inline-start: -0.25rem" />
      <Separator orientation="vertical" class="mx-3 align-self-center" style="height: 1rem" />
      <h1 class="m-0 fs-md fw-medium">Documents</h1>
      <div class="ms-auto d-flex align-items-center gap-3">
        <Button
          variant="ghost"
          as="a"
          size="sm"
          class="d-none sm:d-flex"
          href="https://github.com/achingachris/shadcn-bootstrap"
          rel="noopener noreferrer"
          target="_blank"
        >
          GitHub
        </Button>
      </div>
    </div>
  </header>
</template>
