<script setup lang="ts">
import { computed, ref } from "vue";
import { Trash2 } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const WORKSPACE = "acme-prod";

function closeDialog(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  import("bootstrap").then(({ Dialog: BsDialog }) => {
    BsDialog.getOrCreateInstance(el).hide();
  });
}

const confirm = ref("");
const matches = computed(() => confirm.value === WORKSPACE);

function onDelete() {
  if (!matches.value) return;
  confirm.value = "";
  closeDialog("overlay-03-delete");
}
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 40rem">
      <p class="fg-3 small mb-2">Settings · Danger zone</p>
      <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Delete workspace</h1>
      <p class="fg-3 mb-6">This removes every project, member invite, and audit log for this workspace.</p>

      <Card class="border-danger">
        <CardHeader>
          <CardTitle>acme-prod</CardTitle>
          <CardDescription>14 projects · 38 members · created Jan 2024</CardDescription>
        </CardHeader>
        <CardContent>
          <Dialog id="overlay-03-delete">
            <DialogTrigger :as="Button" variant="destructive">
              <Trash2 :size="15" aria-hidden="true" />
              Delete workspace
            </DialogTrigger>
            <DialogContent style="width: min(100%, 26rem)">
              <DialogHeader>
                <DialogTitle>Type the workspace name</DialogTitle>
                <DialogDescription>
                  Deleting <span class="fw-medium">{{ WORKSPACE }}</span> cannot be undone. Type the name to enable
                  Delete.
                </DialogDescription>
              </DialogHeader>
              <Field>
                <FieldLabel for="confirm-name">Workspace name</FieldLabel>
                <Input
                  id="confirm-name"
                  v-model="confirm"
                  autocomplete="off"
                  :spellcheck="false"
                  :placeholder="WORKSPACE"
                />
                <FieldDescription>Must match exactly, including hyphens.</FieldDescription>
              </Field>
              <DialogFooter>
                <DialogClose :as="Button" type="button" variant="outline" @click="confirm = ''">Cancel</DialogClose>
                <Button type="button" variant="destructive" :disabled="!matches" @click="onDelete">
                  Delete forever
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </div>
  </main>
</template>
