<script setup lang="ts">
import { ref } from "vue";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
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
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const transferEmail = ref("");
const confirmName = ref("");
const transferred = ref(false);
const deleted = ref(false);
</script>

<template>
  <main
    v-if="deleted"
    class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex align-items-center"
    style="max-width: 32rem"
  >
    <Alert variant="destructive" class="w-100">
      <AlertTitle>Workspace scheduled for deletion</AlertTitle>
      <AlertDescription>
        Northwind will be permanently removed in 14 days. Contact support if this was a mistake.
      </AlertDescription>
    </Alert>
  </main>

  <main v-else class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 42rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Danger zone</h1>
      <p class="fg-3 mb-0">Transfer ownership or permanently delete this workspace.</p>
    </header>

    <Alert v-if="transferred">
      <AlertTitle>Transfer initiated</AlertTitle>
      <AlertDescription>
        An ownership invite was sent to {{ transferEmail }}. You remain owner until they accept.
      </AlertDescription>
    </Alert>

    <section class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
      <div>
        <h2 class="h5 mb-1">Transfer ownership</h2>
        <p class="fg-3 small mb-0">
          Move the Owner role to another active admin. You will become an Admin afterward.
        </p>
      </div>
      <Dialog>
        <DialogTrigger :as="Button" type="button" variant="outline" class="align-self-start">
          Transfer workspace
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Transfer Northwind</DialogTitle>
            <DialogDescription>Enter the email of an existing Admin who should become Owner.</DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel for="transfer-email">New owner email</FieldLabel>
            <Input
              id="transfer-email"
              v-model="transferEmail"
              type="email"
              placeholder="admin@northwind.com"
              autocomplete="email"
            />
          </Field>
          <DialogFooter>
            <DialogClose :as="Button" type="button" variant="outline">Cancel</DialogClose>
            <DialogClose
              :as="Button"
              type="button"
              :disabled="!transferEmail.includes('@')"
              @click="transferred = true"
            >
              Send transfer invite
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>

    <section class="border border-danger p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
      <div>
        <h2 class="h5 mb-1">Delete workspace</h2>
        <p class="fg-3 small mb-0">
          Deletes projects, members, invoices, and audit history after a 14-day grace period. This cannot be undone
          after that window.
        </p>
      </div>
      <Dialog>
        <DialogTrigger :as="Button" type="button" variant="destructive" class="align-self-start">
          Delete workspace
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Northwind?</DialogTitle>
            <DialogDescription>
              Type the workspace name to confirm. Billing stops at the end of the current period.
            </DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel for="confirm-name">Workspace name</FieldLabel>
            <Input id="confirm-name" v-model="confirmName" placeholder="Northwind" autocomplete="off" />
            <FieldDescription>Enter Northwind exactly.</FieldDescription>
          </Field>
          <DialogFooter>
            <DialogClose :as="Button" type="button" variant="outline">Keep workspace</DialogClose>
            <DialogClose
              :as="Button"
              type="button"
              variant="destructive"
              :disabled="confirmName !== 'Northwind'"
              @click="deleted = true"
            >
              Delete permanently
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  </main>
</template>
