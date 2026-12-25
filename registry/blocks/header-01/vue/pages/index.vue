<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
</script>

<template>
  <section class="d-flex min-vh-100 flex-column align-items-center justify-content-center gap-4 px-7 py-11 text-center">
    <Badge variant="outline">Now in public beta</Badge>
    <h1 class="mb-0" style="font-size: clamp(2.5rem, 6vw, 4rem); letter-spacing: -0.04em; line-height: 1.05; font-weight: 600">
      Ship the quiet version of your product
    </h1>
    <p class="fg-3 mb-0" style="max-width: 34rem; font-size: 1.125rem; line-height: 1.6">
      One claim in the middle of the page, two actions, and a short line of proof under them.
    </p>
    <div class="d-flex flex-wrap justify-content-center gap-2">
      <Button size="lg" class="gap-2">
        Get started
        <ArrowRight />
      </Button>
      <Button size="lg" variant="outline">Read the docs</Button>
    </div>
    <div class="d-flex align-items-center gap-3 mt-2">
      <AvatarGroup>
        <Avatar size="sm">
          <AvatarFallback>AO</AvatarFallback>
        </Avatar>
        <Avatar size="sm">
          <AvatarFallback>JK</AvatarFallback>
        </Avatar>
        <Avatar size="sm">
          <AvatarFallback>ML</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+12</AvatarGroupCount>
      </AvatarGroup>
      <p class="fg-3 small mb-0">Joined this week by 18 teams</p>
    </div>
  </section>
</template>
