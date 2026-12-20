<script setup lang="ts">
import { ref } from "vue";
import { ExternalLink } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/components/ui/message";
import { MessageScroller, MessageScrollerContent } from "@/components/ui/message-scroller";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const sources = [
  {
    id: 1,
    title: "Bootstrap 6 theming guide",
    href: "https://blog.getbootstrap.com/",
    snippet: "Cascade layers and unprefixed Sass tokens in alpha.2.",
  },
  {
    id: 2,
    title: "shadcn-bootstrap bridge notes",
    href: "#",
    snippet: "Map --primary onto --bs-primary after Bootstrap loads.",
  },
  {
    id: 3,
    title: "Release checklist",
    href: "#",
    snippet: "Verify light, dark, and rtl before tagging.",
  },
];

const active = ref<number | null>(null);
</script>

<template>
  <div :class="$style.shell">
    <section class="d-flex flex-column min-vh-100">
      <header class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-3">
        <div>
          <p class="small fg-3 mb-0">Answer</p>
          <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Cited reply</h1>
        </div>
        <Badge variant="outline">3 sources</Badge>
      </header>

      <MessageScroller class="flex-grow-1" style="min-height: 0">
        <MessageScrollerContent class="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style="max-width: 40rem">
          <Message align="end">
            <MessageAvatar>
              <Avatar size="sm">
                <AvatarFallback>You</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <Bubble align="end">
                <BubbleContent>How should we wire shadcn tokens onto Bootstrap 6?</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>

          <Message>
            <MessageAvatar>
              <Avatar size="sm">
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <MessageHeader>Assistant</MessageHeader>
              <Bubble variant="secondary">
                <!-- The numbers sit right against the text before and after them, with no space. -->
                <BubbleContent>
                  Keep the bridge unlayered and load it after Bootstrap<a href="#source-1" :class="$style.cite" aria-label="Source 1" @click="active = 1">[1]</a>. Map shadcn color tokens onto `--bs-*` variables, and leave fonts out of the unlayered block<a href="#source-2" :class="$style.cite" aria-label="Source 2" @click="active = 2">[2]</a>. Finish with a light, dark, and rtl pass before release<a href="#source-3" :class="$style.cite" aria-label="Source 3" @click="active = 3">[3]</a>.
                </BubbleContent>
              </Bubble>
              <MessageFooter>
                <span class="fg-3">AI generated · numbered citations</span>
              </MessageFooter>
            </MessageContent>
          </Message>
        </MessageScrollerContent>
      </MessageScroller>
    </section>

    <aside :class="[$style.sources, 'd-flex flex-column bg-1']">
      <div class="px-3 py-3">
        <h2 class="h6 mb-0">Sources</h2>
        <p class="small fg-3 mb-0">Jump from a number in the answer</p>
      </div>
      <Separator />
      <ScrollArea class="flex-grow-1" role="region" aria-label="Citation list" style="min-height: 0">
        <ol class="list-unstyled p-3 d-flex flex-column gap-3 mb-0">
          <li
            v-for="source in sources"
            :key="source.id"
            :id="`source-${source.id}`"
            class="border p-3"
            :style="{
              borderRadius: 'var(--radius)',
              outline: active === source.id ? '1px solid var(--foreground)' : undefined,
            }"
          >
            <div class="d-flex align-items-start justify-content-between gap-2 mb-2">
              <p class="mb-0 fw-medium">
                <span class="fg-3 me-2" style="font-variant-numeric: tabular-nums">[{{ source.id }}]</span>{{ source.title }}
              </p>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                as="a"
                :href="source.href"
                :aria-label="`Open ${source.title}`"
              >
                <ExternalLink :size="14" aria-hidden="true" />
              </Button>
            </div>
            <p class="small fg-3 mb-0">{{ source.snippet }}</p>
          </li>
        </ol>
      </ScrollArea>
    </aside>
  </div>
</template>

<style module>
@layer custom {
  .shell {
    min-height: 100vh;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(16rem, 20rem);
  }

  .sources {
    border-inline-start: 1px solid var(--border);
    min-height: 0;
  }

  .cite {
    font-variant-numeric: tabular-nums;
    font-size: 0.7em;
    vertical-align: super;
    margin-inline-start: 0.1em;
    text-decoration: none;
  }

  .cite:hover,
  .cite:focus-visible {
    text-decoration: underline;
  }

  @media (max-width: 991.98px) {
    .shell {
      grid-template-columns: 1fr;
    }

    .sources {
      border-inline-start: 0;
      border-top: 1px solid var(--border);
    }
  }
}
</style>
