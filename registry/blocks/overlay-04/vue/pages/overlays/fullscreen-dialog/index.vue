<script setup lang="ts">
import { FilePenLine } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const sections = [
  ["Summary", "What changed and why it matters to customers."],
  ["Audience", "Who should see this release note first."],
  ["Rollout", "Channels, dates, and owners for the announcement."],
  ["Risks", "Known gaps, workarounds, and support macros."],
];
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 44rem">
      <p class="fg-3 small mb-2">Docs · Releases</p>
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
        <div>
          <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Release notes draft</h1>
          <p class="fg-3 mb-0">Open the editor for a full-screen pass with a sticky save bar.</p>
        </div>
        <Dialog id="overlay-04-fullscreen">
          <DialogTrigger :as="Button">
            <FilePenLine :size="15" aria-hidden="true" />
            Open editor
          </DialogTrigger>
          <DialogContent :class="['dialog-fullscreen', $style.shell]" :show-close-button="false">
            <div :class="[$style.header, 'px-7 py-4']">
              <DialogHeader class="mb-0 p-0 border-0">
                <DialogTitle>Edit release notes</DialogTitle>
                <DialogDescription>Header and footer stay put while the body scrolls.</DialogDescription>
              </DialogHeader>
            </div>
            <div :class="$style.body">
              <Row :gutter="5">
                <Col :span="12" :lg="8">
                  <FieldGroup>
                    <Field>
                      <FieldLabel for="release-title">Title</FieldLabel>
                      <Input id="release-title" default-value="March reliability refresh" />
                    </Field>
                    <Field>
                      <FieldLabel for="release-lede">Lede</FieldLabel>
                      <Textarea
                        id="release-lede"
                        :rows="4"
                        default-value="Faster exports, clearer audit trails, and a quieter notification inbox."
                      />
                    </Field>
                    <Field v-for="[label, hint] in sections" :key="label">
                      <FieldLabel :for="`section-${label}`">{{ label }}</FieldLabel>
                      <Textarea :id="`section-${label}`" :rows="5" :placeholder="hint" />
                    </Field>
                  </FieldGroup>
                </Col>
                <Col :span="12" :lg="4">
                  <div class="border rounded-3 p-4 sticky-top" style="top: 1rem">
                    <p class="small fw-medium mb-2">Checklist</p>
                    <ul class="small fg-3 mb-0 ps-3">
                      <li class="mb-2">Link related changelog entries</li>
                      <li class="mb-2">Confirm support macros</li>
                      <li class="mb-0">Schedule customer email</li>
                    </ul>
                  </div>
                </Col>
              </Row>
            </div>
            <div :class="$style.footer">
              <DialogClose :as="Button" type="button" variant="outline">Discard</DialogClose>
              <DialogClose :as="Button" type="button">Save draft</DialogClose>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <article class="border-top pt-5">
        <h2 class="h5 mb-2">March reliability refresh</h2>
        <p class="fg-3 mb-0">
          Draft status. Open the full-screen editor to revise sections without losing the page context behind the
          dialog.
        </p>
      </article>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .shell {
    display: flex;
    flex-direction: column;
    height: 100%;
    max-height: 100%;
    padding: 0;
    overflow: hidden;
  }

  .header,
  .footer {
    flex-shrink: 0;
    background: var(--background);
  }

  .header {
    position: sticky;
    top: 0;
    z-index: 1;
    border-block-end: 1px solid var(--border);
  }

  .body {
    flex: 1 1 auto;
    overflow-y: auto;
    padding: 1.5rem 1.75rem;
  }

  .footer {
    position: sticky;
    bottom: 0;
    z-index: 1;
    border-block-start: 1px solid var(--border);
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 0.5rem;
    padding: 1rem 1.75rem;
  }
}
</style>
