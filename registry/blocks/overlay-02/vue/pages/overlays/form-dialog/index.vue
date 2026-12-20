<script setup lang="ts">
import { ref } from "vue";
import { Plus } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const tasks = [
  ["Ship invoice export", "Amina O.", "In review"],
  ["Fix timezone on reports", "Samir R.", "Todo"],
  ["Update onboarding copy", "Leila K.", "Done"],
];

function closeDialog(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  import("bootstrap").then(({ Dialog: BsDialog }) => {
    BsDialog.getOrCreateInstance(el).hide();
  });
}

const title = ref("");
const owner = ref("");
const notes = ref("");
const errors = ref<{ title?: string; owner?: string }>({});
const created = ref<string | null>(null);

function validate() {
  const next: { title?: string; owner?: string } = {};
  if (!title.value.trim()) next.title = "Add a task title.";
  if (!owner.value.trim()) next.owner = "Name an owner.";
  errors.value = next;
  return Object.keys(next).length === 0;
}

function onSubmit() {
  if (!validate()) return;
  created.value = title.value.trim();
  title.value = "";
  owner.value = "";
  notes.value = "";
  errors.value = {};
  closeDialog("overlay-02-task");
}
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 48rem">
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-6">
        <div>
          <p class="fg-3 small mb-2">Board · Sprint 14</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Tasks</h1>
        </div>

        <Dialog id="overlay-02-task">
          <DialogTrigger :as="Button">
            <Plus :size="15" aria-hidden="true" />
            New task
          </DialogTrigger>
          <DialogContent style="width: min(100%, 28rem)">
            <DialogHeader>
              <DialogTitle>New task</DialogTitle>
              <DialogDescription>Required fields must be filled before this dialog closes.</DialogDescription>
            </DialogHeader>
            <form class="d-flex flex-column gap-4" novalidate @submit.prevent="onSubmit">
              <FieldGroup>
                <Field>
                  <FieldLabel for="task-title">Title</FieldLabel>
                  <Input
                    id="task-title"
                    v-model="title"
                    :aria-invalid="Boolean(errors.title) || undefined"
                    placeholder="What needs doing"
                  />
                  <FieldError v-if="errors.title">{{ errors.title }}</FieldError>
                </Field>
                <Field>
                  <FieldLabel for="task-owner">Owner</FieldLabel>
                  <Input
                    id="task-owner"
                    v-model="owner"
                    :aria-invalid="Boolean(errors.owner) || undefined"
                    placeholder="Teammate name"
                  />
                  <FieldError v-if="errors.owner">{{ errors.owner }}</FieldError>
                </Field>
                <Field>
                  <FieldLabel for="task-notes">Notes</FieldLabel>
                  <Textarea id="task-notes" v-model="notes" :rows="3" />
                </Field>
              </FieldGroup>
              <DialogFooter>
                <DialogClose :as="Button" type="button" variant="outline">Cancel</DialogClose>
                <Button type="submit">Create task</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <p v-if="created" class="small mb-4 border-start border-3 ps-3" style="border-color: var(--foreground)">
        Created <span class="fw-medium">{{ created }}</span>. It appears at the top of the list after refresh.
      </p>

      <ul class="list-unstyled mb-0 border-top">
        <li v-for="[name, person, status] in tasks" :key="name" class="border-bottom py-4">
          <Row class="align-items-center" :gutter="3">
            <Col :span="12" :md="6">
              <p class="mb-0 fw-medium">{{ name }}</p>
            </Col>
            <Col :span="6" :md="3">
              <p class="fg-3 small mb-0">{{ person }}</p>
            </Col>
            <Col :span="6" :md="3">
              <p class="small mb-0 md:text-end">{{ status }}</p>
            </Col>
          </Row>
        </li>
      </ul>
    </div>
  </main>
</template>
