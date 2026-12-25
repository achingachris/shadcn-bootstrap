<script setup lang="ts">
import { ref } from "vue";
import { Eye, Save, Send } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

const title = ref("Introducing the productivity blocks");
const slug = ref("introducing-productivity-blocks");
const summary = ref("Nineteen React blocks covering tasks, time, notes, media, and ops tooling for shadcn-bootstrap.");
const body = ref(
  "This release fills the productivity category with focused demos: lists, editors, grids, and timelines that reuse the same Bootstrap 6 classes across frameworks.",
);
const status = ref("Draft");
const saved = ref(true);

const markDirty = () => {
  saved.value = false;
};

function publish() {
  status.value = "Published";
  saved.value = true;
}
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 74rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <div>
        <p class="fg-3 small mb-1">Content / Blog</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Entry editor</h1>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <Badge variant="outline">{{ saved ? "Saved" : "Unsaved" }}</Badge>
        <Button type="button" size="sm" variant="outline">
          <Eye :size="14" aria-hidden="true" />
          Preview
        </Button>
        <Button type="button" size="sm" variant="outline" :disabled="saved" @click="saved = true">
          <Save :size="14" aria-hidden="true" />
          Save
        </Button>
        <Button type="button" size="sm" :disabled="status === 'Published'" @click="publish">
          <Send :size="14" aria-hidden="true" />
          Publish
        </Button>
      </div>
    </header>

    <Row class="g-5">
      <Col :lg="8" class="d-flex flex-column gap-4">
        <Field>
          <FieldLabel for="cms-title">Title</FieldLabel>
          <Input id="cms-title" v-model="title" @update:model-value="markDirty" />
        </Field>
        <Field>
          <FieldLabel for="cms-slug">Slug</FieldLabel>
          <Input id="cms-slug" v-model="slug" @update:model-value="markDirty" />
          <FieldDescription>Appears in the public URL.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel for="cms-summary">Summary</FieldLabel>
          <Textarea id="cms-summary" v-model="summary" :rows="3" @update:model-value="markDirty" />
        </Field>
        <Field>
          <FieldLabel for="cms-body">Body</FieldLabel>
          <Textarea id="cms-body" v-model="body" :rows="10" @update:model-value="markDirty" />
        </Field>
      </Col>

      <Col :lg="4">
        <aside class="border p-4 d-flex flex-column gap-4" style="border-radius: var(--radius)">
          <h2 class="h6 mb-0">Publishing</h2>
          <Field>
            <FieldLabel>Status</FieldLabel>
            <Select v-model="status" @update:model-value="markDirty">
              <SelectTrigger aria-label="Entry status" data-bs-strategy="fixed">
                <SelectValue placeholder="Choose status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="In review">In review</SelectItem>
                <SelectItem value="Published">Published</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Separator />
          <dl class="small mb-0 d-flex flex-column gap-2">
            <div class="d-flex justify-content-between gap-3">
              <dt class="fg-3 mb-0">Author</dt>
              <dd class="mb-0">Amara Osei</dd>
            </div>
            <div class="d-flex justify-content-between gap-3">
              <dt class="fg-3 mb-0">Updated</dt>
              <dd class="mb-0">{{ saved ? "Just now" : "Editing" }}</dd>
            </div>
            <div class="d-flex justify-content-between gap-3">
              <dt class="fg-3 mb-0">Locale</dt>
              <dd class="mb-0">en-US</dd>
            </div>
          </dl>
        </aside>
      </Col>
    </Row>
  </main>
</template>
