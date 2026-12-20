<script setup lang="ts">
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Col, Row } from "@/components/ui/grid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TypographyMuted } from "@/components/ui/typography";
import { Image } from "@/components/ui/image";

const panels = [
  {
    value: "overview",
    label: "Overview",
    title: "What ships in the kit",
    body: "A reading layout, a figure pattern, and the callouts you saw on the previous page. Nothing here needs a second stylesheet.",
    mediaAlt: "Overview diagram of the content kit",
  },
  {
    value: "media",
    label: "Media",
    title: "How images sit beside copy",
    body: "The media panel keeps a 16:9 frame so the tab height stays stable when you switch. Captions stay under the image, not over it.",
    mediaAlt: "Sample media frame for the content kit",
  },
  {
    value: "authors",
    label: "Authors",
    title: "Who edits the pages",
    body: "Two editors share the queue. One owns structure; the other owns the final read for tone and spelling.",
    mediaAlt: "Editorial desk for the content kit",
  },
];
</script>

<template>
  <section class="px-7 py-11">
    <div class="mx-auto d-flex flex-column gap-5" style="max-width: 56rem">
      <header class="d-flex flex-column gap-2">
        <Badge variant="outline" class="align-self-start">Content</Badge>
        <h1 class="h2 mb-0" style="letter-spacing: -0.03em">One topic, three panels</h1>
        <TypographyMuted class="mb-0">
          Tabs keep related text and media on the same page without stacking three articles.
        </TypographyMuted>
      </header>

      <Tabs default-value="overview">
        <TabsList variant="line" aria-label="Content panels">
          <TabsTrigger v-for="panel in panels" :key="panel.value" :value="panel.value">
            {{ panel.label }}
          </TabsTrigger>
        </TabsList>
        <TabsContent v-for="panel in panels" :key="panel.value" :value="panel.value" class="pt-5">
          <Row :gutter="5" class="align-items-start">
            <Col :span="12" :md="6">
              <h2 class="h4 mb-3">{{ panel.title }}</h2>
              <p class="mb-0" style="max-width: 28rem">{{ panel.body }}</p>
            </Col>
            <Col :span="12" :md="6">
              <AspectRatio :ratio="16 / 9" class="border overflow-hidden bg-2">
                <Image fluid src="/placeholder.svg" :alt="panel.mediaAlt" class="w-100 h-100 object-fit-cover" />
              </AspectRatio>
            </Col>
          </Row>
        </TabsContent>
      </Tabs>
    </div>
  </section>
</template>
