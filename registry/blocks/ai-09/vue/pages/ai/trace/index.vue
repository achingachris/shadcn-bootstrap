<script setup lang="ts">
import { ref } from "vue";
import { CheckCircle2, LoaderCircle, Search, Terminal, Wrench } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message";
import { MessageScroller, MessageScrollerContent } from "@/components/ui/message-scroller";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";

const expanded = ref(true);

const log = `$ pnpm build --filter docs
error: cache key mismatch for docs:dist
hint: clear .turbo and retry`;
</script>

<template>
  <div class="min-vh-100 d-flex flex-column bg-body">
    <header class="px-4 py-3 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
      <div>
        <p class="small fg-3 mb-0">Agent turn</p>
        <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Tool call and reasoning trace</h1>
      </div>
      <Badge variant="outline">AI generated</Badge>
    </header>

    <MessageScroller class="flex-grow-1" style="min-height: 0">
      <MessageScrollerContent class="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style="max-width: 44rem">
        <Message align="end">
          <MessageAvatar>
            <Avatar size="sm">
              <AvatarFallback>You</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble align="end">
              <BubbleContent>Why did last night's deploy fail the cache step?</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>

        <Message>
          <MessageAvatar>
            <Avatar size="sm">
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent class="d-flex flex-column gap-3">
            <MessageHeader>Scholar agent</MessageHeader>

            <div class="border p-3" style="border-radius: var(--radius)">
              <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
                <p class="small fw-medium mb-0">Reasoning and tools</p>
                <Button type="button" size="sm" variant="ghost" @click="expanded = !expanded">
                  {{ expanded ? "Collapse" : "Expand" }}
                </Button>
              </div>

              <Trace v-if="expanded">
                <TraceLine>
                  <TraceIcon>
                    <Search :size="14" />
                  </TraceIcon>
                  <TraceTitle>Searched deploy logs for cache miss</TraceTitle>
                  <TraceDescription>12 hits</TraceDescription>
                </TraceLine>

                <!-- :as="TraceLine": the line itself is the trigger, as React's asChild makes it. -->
                <TraceCollapsible default-open>
                  <TraceCollapsibleTrigger :as="TraceLine">
                    <TraceIcon>
                      <Terminal :size="14" />
                    </TraceIcon>
                    <TraceTitle>Ran `pnpm build --filter docs`</TraceTitle>
                    <TraceDescription>14s</TraceDescription>
                  </TraceCollapsibleTrigger>
                  <TraceCollapsibleContent>
                    <pre class="mb-0 font-monospace small p-2 bg-1 border" style="border-radius: var(--radius)">{{ log }}</pre>
                  </TraceCollapsibleContent>
                </TraceCollapsible>

                <TraceLine status="running">
                  <TraceIcon>
                    <LoaderCircle :size="14" />
                  </TraceIcon>
                  <TraceTitle>Comparing cache keys across the last six deploys</TraceTitle>
                </TraceLine>

                <TraceCollapsible>
                  <TraceCollapsibleTrigger :as="TraceLine">
                    <TraceIcon>
                      <Wrench :size="14" />
                    </TraceIcon>
                    <TraceTitle>Called get_env_diff</TraceTitle>
                    <TraceDescription>pending</TraceDescription>
                  </TraceCollapsibleTrigger>
                  <TraceCollapsibleContent>
                    <p class="small fg-3 mb-0">Waiting for tool output.</p>
                  </TraceCollapsibleContent>
                </TraceCollapsible>

                <TraceLine>
                  <TraceIcon>
                    <CheckCircle2 :size="14" />
                  </TraceIcon>
                  <TraceTitle>Drafted root cause summary</TraceTitle>
                </TraceLine>
              </Trace>
              <p v-else class="small fg-3 mb-0">3 completed steps · 1 running</p>
            </div>

            <Bubble variant="secondary">
              <BubbleContent>
                The cache key for `docs:dist` changed after the theme token rename, but the remote cache still served the previous key. Clear `.turbo` or bump the cache namespace, then redeploy.
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </MessageScrollerContent>
    </MessageScroller>
  </div>
</template>
