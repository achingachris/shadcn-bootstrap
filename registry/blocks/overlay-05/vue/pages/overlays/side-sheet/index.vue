<script setup lang="ts">
import { Pencil } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";

const customers = [
  ["Amina Otieno", "amina@northwind.co", "Team", "Active"],
  ["Samir Rahman", "samir@northwind.co", "Team", "Active"],
  ["Leila Kamau", "leila@harbor.io", "Starter", "Trial"],
  ["Jonas Berg", "jonas@berg.studio", "Team", "Paused"],
];
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 56rem">
      <p class="fg-3 small mb-2">CRM · Customers</p>
      <h1 class="h3 mb-5" style="letter-spacing: -0.03em">Accounts</h1>

      <div class="border-top">
        <div v-for="([name, email, plan, status], index) in customers" :key="email" class="border-bottom py-4">
          <Row class="align-items-center" :gutter="3">
            <Col :span="12" :md="4">
              <p class="mb-0 fw-medium">{{ name }}</p>
              <p class="fg-3 small mb-0">{{ email }}</p>
            </Col>
            <Col :span="4" :md="2">
              <p class="small mb-0">{{ plan }}</p>
            </Col>
            <Col :span="4" :md="2">
              <p class="small mb-0">{{ status }}</p>
            </Col>
            <Col :span="4" :md="4" class="md:text-end">
              <Sheet v-if="index === 0" id="overlay-05-edit">
                <SheetTrigger :as="Button" size="sm" variant="outline">
                  <Pencil :size="14" aria-hidden="true" />
                  Edit
                </SheetTrigger>
                <SheetContent side="right" class="d-flex flex-column">
                  <SheetHeader>
                    <SheetTitle>Edit customer</SheetTitle>
                    <SheetDescription>Changes apply to invoices and member invites.</SheetDescription>
                  </SheetHeader>
                  <form class="d-flex flex-column flex-grow-1 gap-4 px-4 pb-2 overflow-y-auto" @submit.prevent>
                    <FieldGroup>
                      <Field>
                        <FieldLabel for="cust-name">Name</FieldLabel>
                        <Input id="cust-name" :default-value="name" />
                      </Field>
                      <Field>
                        <FieldLabel for="cust-email">Email</FieldLabel>
                        <Input id="cust-email" type="email" :default-value="email" />
                      </Field>
                      <Field>
                        <FieldLabel for="cust-company">Company</FieldLabel>
                        <Input id="cust-company" default-value="Northwind" />
                      </Field>
                      <Field>
                        <FieldLabel for="cust-notes">Internal notes</FieldLabel>
                        <Textarea id="cust-notes" :rows="4" default-value="Primary billing contact for Team plan." />
                      </Field>
                    </FieldGroup>
                  </form>
                  <SheetFooter>
                    <SheetClose :as="Button" type="button" variant="outline">Cancel</SheetClose>
                    <SheetClose :as="Button" type="button">Save changes</SheetClose>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
              <Button v-else size="sm" variant="ghost" disabled>Edit</Button>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  </main>
</template>
