<script setup lang="ts">
import { ref } from "vue";
import { LifeBuoy, X } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const articles = [
  { id: "a1", title: "Reset a teammate password" },
  { id: "a2", title: "Change the billing email" },
  { id: "a3", title: "Export an audit log" },
];

const open = ref(true);
const tab = ref<"articles" | "message">("articles");
const sent = ref(false);
</script>

<template>
  <main :class="$style.stage">
    <div class="px-4 md:px-7 py-7 mx-auto" style="max-width: 48rem">
      <h1 class="h2 mb-2" style="letter-spacing: -0.04em">Workspace home</h1>
      <p class="fg-3 mb-0">The support widget sits over the page with articles and a short form.</p>
    </div>

    <aside v-if="open" :class="$style.panel" aria-label="Support widget">
      <header class="px-3 py-3 border-bottom d-flex align-items-center justify-content-between gap-2">
        <div>
          <p class="small fw-medium mb-0">Support</p>
          <p class="fg-3 small mb-0">Articles and a message</p>
        </div>
        <Button type="button" size="icon-sm" variant="ghost" aria-label="Close support" @click="open = false">
          <X :size="16" aria-hidden="true" />
        </Button>
      </header>

      <div class="px-3 pt-3 d-flex gap-2">
        <Button
          type="button"
          size="sm"
          :variant="tab === 'articles' ? 'default' : 'outline'"
          :aria-pressed="tab === 'articles'"
          @click="tab = 'articles'"
        >
          Articles
        </Button>
        <Button
          type="button"
          size="sm"
          :variant="tab === 'message' ? 'default' : 'outline'"
          :aria-pressed="tab === 'message'"
          @click="tab = 'message'"
        >
          Message
        </Button>
      </div>

      <div :class="[$style.body, 'px-3 py-3']">
        <ul v-if="tab === 'articles'" class="list-unstyled mb-0">
          <li v-for="(article, index) in articles" :key="article.id" :class="['py-2', { 'border-top': index > 0 }]">
            <a href="#article" class="small">{{ article.title }}</a>
          </li>
        </ul>
        <div v-else-if="sent">
          <p class="fw-medium mb-1">Message sent</p>
          <p class="fg-3 small mb-3">A teammate replies on weekdays within one business day.</p>
          <Button type="button" size="sm" variant="outline" @click="sent = false">Write another</Button>
        </div>
        <form v-else class="d-flex flex-column gap-3" @submit.prevent="sent = true">
          <FieldGroup>
            <Field>
              <FieldLabel for="support-email">Email</FieldLabel>
              <Input id="support-email" type="email" required autocomplete="email" />
            </Field>
            <Field>
              <FieldLabel for="support-note">How can we help?</FieldLabel>
              <Textarea id="support-note" :rows="4" required />
            </Field>
          </FieldGroup>
          <Button type="submit" size="sm">Send message</Button>
        </form>
      </div>
    </aside>

    <div :class="$style.launcher">
      <Button
        type="button"
        size="lg"
        :aria-expanded="open"
        :aria-label="open ? 'Hide support widget' : 'Open support widget'"
        @click="open = !open"
      >
        <LifeBuoy :size="18" aria-hidden="true" />
        Help
      </Button>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .stage {
    min-height: 100vh;
    position: relative;
    background: var(--muted);
  }

  .panel {
    position: fixed;
    right: 1.25rem;
    bottom: 5rem;
    width: min(22rem, calc(100vw - 2rem));
    max-height: min(34rem, calc(100vh - 7rem));
    display: flex;
    flex-direction: column;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--background);
    box-shadow: 0 18px 48px color-mix(in oklab, var(--foreground) 12%, transparent);
    overflow: hidden;
    z-index: 3;
  }

  .launcher {
    position: fixed;
    right: 1.25rem;
    bottom: 1.25rem;
    z-index: 3;
  }

  .body {
    overflow: auto;
    flex: 1;
    min-height: 0;
  }
}
</style>
