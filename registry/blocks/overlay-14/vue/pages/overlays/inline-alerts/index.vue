<script setup lang="ts">
import { ref } from "vue";
import { CircleAlert, Info } from "@lucide/vue";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

const submitted = ref(false);
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 52rem">
      <p class="fg-3 small mb-2">Settings · Profile</p>
      <h1 class="h3 mb-6" style="letter-spacing: -0.03em">Account details</h1>

      <Row :gutter="5">
        <Col :span="12" :lg="7">
          <form class="d-flex flex-column gap-4 border-top pt-4" @submit.prevent="submitted = true">
            <Alert v-if="submitted" variant="destructive">
              <CircleAlert aria-hidden="true" />
              <AlertTitle>Username is already taken</AlertTitle>
              <AlertDescription>Try another handle. Display name can stay the same.</AlertDescription>
            </Alert>

            <FieldGroup>
              <Field>
                <FieldLabel for="display-name">Display name</FieldLabel>
                <Input id="display-name" default-value="Amina Otieno" />
              </Field>
              <Field>
                <FieldLabel for="username">Username</FieldLabel>
                <Input id="username" default-value="amina" :aria-invalid="submitted || undefined" />
              </Field>
            </FieldGroup>
            <Button type="submit" class="align-self-start">Save profile</Button>
          </form>
        </Col>
        <Col :span="12" :lg="5">
          <Card>
            <CardHeader>
              <CardTitle>Billing contact</CardTitle>
              <CardDescription>Used on invoices and dunning email.</CardDescription>
            </CardHeader>
            <CardContent class="d-flex flex-column gap-3">
              <Alert>
                <Info aria-hidden="true" />
                <AlertTitle>Finance owns this address</AlertTitle>
                <AlertDescription>
                  Changing it notifies finance@northwind.co and updates the next invoice PDF.
                </AlertDescription>
              </Alert>
              <p class="small mb-0">
                Current contact: <span class="fw-medium">finance@northwind.co</span>
              </p>
            </CardContent>
          </Card>
        </Col>
      </Row>
    </div>
  </main>
</template>
