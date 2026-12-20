<script setup lang="ts">
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Image } from "@/components/ui/image";

const posts = [
  "Shipped the forum thread list with tag filters.",
  "Notes from the EU region selector smoke test.",
  "Cover variants narrowed to the monochrome lockup.",
];

const about = [
  ["Role", "Product design"],
  ["Location", "Nairobi"],
  ["Joined", "March 2024"],
] as const;
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 48rem">
    <section class="border overflow-hidden" style="border-radius: var(--radius)">
      <div :class="$style.cover" aria-hidden="true" />
      <div class="px-4 pb-4">
        <div :class="`d-flex flex-wrap align-items-end justify-content-between gap-3 ${$style.avatarWrap}`">
          <Avatar style="width: 5rem; height: 5rem; border: 3px solid var(--background)">
            <AvatarFallback style="font-size: 1.5rem">EV</AvatarFallback>
          </Avatar>
          <div class="d-flex gap-2">
            <Button type="button" variant="outline" size="sm">Message</Button>
            <Button type="button" size="sm">Follow</Button>
          </div>
        </div>
        <h1 class="h3 mt-3 mb-1" style="letter-spacing: -0.03em">Elena Voss</h1>
        <p class="fg-3 mb-3">@elena · Designs the quiet parts</p>
        <Row class="g-3 text-center">
          <Col :span="4"><p class="h5 mb-0" style="font-variant-numeric: tabular-nums">128</p><p class="fg-3 small mb-0">Posts</p></Col>
          <Col :span="4"><p class="h5 mb-0" style="font-variant-numeric: tabular-nums">2.4k</p><p class="fg-3 small mb-0">Followers</p></Col>
          <Col :span="4"><p class="h5 mb-0" style="font-variant-numeric: tabular-nums">310</p><p class="fg-3 small mb-0">Following</p></Col>
        </Row>
      </div>
      <Separator />
      <div class="p-4">
        <Tabs default-value="posts">
          <TabsList>
            <TabsTrigger value="posts">Posts</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="media">Media</TabsTrigger>
          </TabsList>
          <TabsContent value="posts" class="mt-3">
            <ul class="list-unstyled mb-0 d-flex flex-column gap-3">
              <li v-for="p in posts" :key="p" class="border-top pt-3">{{ p }}</li>
            </ul>
          </TabsContent>
          <TabsContent value="about" class="mt-3">
            <dl class="mb-0">
              <div v-for="[k, v] in about" :key="k" class="d-flex justify-content-between gap-3 border-top py-2">
                <dt class="fg-3 mb-0">{{ k }}</dt>
                <dd class="mb-0 fw-medium">{{ v }}</dd>
              </div>
            </dl>
          </TabsContent>
          <TabsContent value="media" class="mt-3">
            <Row class="g-2">
              <Col v-for="n in [1, 2, 3, 4, 5, 6]" :key="n" :span="4">
                <Image
                  fluid
                  src="/placeholder.svg"
                  alt=""
                  class="w-100 border"
                  style="aspect-ratio: 1; object-fit: cover; border-radius: var(--radius)"
                />
              </Col>
            </Row>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  </main>
</template>

<style module>
@layer custom {
  .cover {
    height: 10rem;
    background: var(--foreground);
    border-radius: var(--radius) var(--radius) 0 0;
  }

  .avatarWrap {
    margin-top: -2.5rem;
  }
}
</style>
