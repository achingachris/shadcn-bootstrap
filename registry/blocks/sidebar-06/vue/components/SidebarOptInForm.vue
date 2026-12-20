<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SidebarInput } from "@/components/ui/sidebar";
</script>

<template>
  <Card size="sm" class="shadow-none">
    <CardHeader>
      <CardTitle class="fs-sm">Subscribe to our newsletter</CardTitle>
      <CardDescription>Opt-in to receive updates and news about the sidebar.</CardDescription>
    </CardHeader>
    <CardContent class="pt-3">
      <form>
        <div class="d-grid" style="gap: 0.625rem">
          <SidebarInput type="email" placeholder="Email" />
          <!-- The sidebar's primary colors through the button's theme tokens, so hover still darkens them. -->
          <Button
            class="w-100 shadow-none"
            size="sm"
            style="--bs-theme-bg: var(--sidebar-primary); --bs-theme-contrast: var(--sidebar-primary-foreground)"
          >
            Subscribe
          </Button>
        </div>
      </form>
    </CardContent>
  </Card>
</template>
