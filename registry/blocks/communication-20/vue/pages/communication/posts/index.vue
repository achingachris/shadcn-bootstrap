<script setup lang="ts">
import { ExternalLink, Repeat2 } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Image } from "@/components/ui/image";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
    <header>
      <p class="fg-3 small mb-1">Gallery</p>
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Post cards</h1>
    </header>

    <Card>
      <CardHeader class="d-flex flex-row gap-3 align-items-center">
        <Avatar><AvatarFallback>ML</AvatarFallback></Avatar>
        <div>
          <CardTitle class="h6 mb-0">Mei Lin</CardTitle>
          <CardDescription class="mb-0">Text · 20m</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <p class="mb-0" style="line-height: 1.55">Signed off on Q3 pricing. Next up: the EU tax tooltip.</p>
      </CardContent>
    </Card>

    <Card>
      <CardHeader class="d-flex flex-row gap-3 align-items-center">
        <Avatar><AvatarFallback>EV</AvatarFallback></Avatar>
        <div>
          <CardTitle class="h6 mb-0">Elena Voss</CardTitle>
          <CardDescription class="mb-0">Image · 1h</CardDescription>
        </div>
      </CardHeader>
      <CardContent class="d-flex flex-column gap-3">
        <p class="mb-0">Cover lockup, dark mode pass.</p>
        <Image
          fluid
          src="/placeholder.svg"
          alt="Cover design preview"
          class="w-100 border"
          style="aspect-ratio: 16/9; object-fit: cover; border-radius: var(--radius)"
        />
      </CardContent>
    </Card>

    <Card>
      <CardHeader class="d-flex flex-row gap-3 align-items-center">
        <Avatar><AvatarFallback>JP</AvatarFallback></Avatar>
        <div>
          <CardTitle class="h6 mb-0">Jon Park</CardTitle>
          <CardDescription class="mb-0">Link · 3h</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <a href="#" class="text-decoration-none fg-body border d-block overflow-hidden" style="border-radius: var(--radius)">
          <Image fluid src="/placeholder.svg" alt="" class="w-100" style="height: 7rem; object-fit: cover" />
          <div class="p-3">
            <p class="small fg-3 mb-1 d-flex align-items-center gap-1">docs.example.com <ExternalLink :size="12" aria-hidden="true" /></p>
            <p class="fw-medium mb-1">Bootstrap 6 cascade layers</p>
            <p class="fg-3 small mb-0">How custom and utilities stack in alpha.2.</p>
          </div>
        </a>
      </CardContent>
    </Card>

    <Card>
      <CardHeader class="pb-2">
        <p class="small fg-3 mb-0 d-flex align-items-center gap-1">
          <Repeat2 :size="14" aria-hidden="true" /> Samir Rahman reposted
        </p>
      </CardHeader>
      <CardContent>
        <div class="d-flex gap-3 mb-3">
          <Avatar><AvatarFallback>AK</AvatarFallback></Avatar>
          <div>
            <p class="mb-0 fw-medium">Amina Kariuki <Badge variant="outline" class="ms-1">Original</Badge></p>
            <p class="fg-3 small mb-0">Yesterday</p>
          </div>
        </div>
        <p class="mb-3" style="line-height: 1.55">Empty states should always offer a next action. Blank screens lose people.</p>
        <Button type="button" size="sm" variant="outline">View thread</Button>
      </CardContent>
    </Card>
  </main>
</template>
