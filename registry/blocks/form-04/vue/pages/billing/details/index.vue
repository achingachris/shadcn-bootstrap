<script setup lang="ts">
import { ref } from "vue";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

const company = ref(true);
const saved = ref(false);
</script>

<template>
  <main class="p-4 md:p-7 mx-auto" style="max-width: 36rem">
    <Card>
      <CardHeader>
        <CardTitle>Billing details</CardTitle>
        <CardDescription>Shown on invoices and tax receipts.</CardDescription>
      </CardHeader>
      <CardContent>
        <p v-if="saved" class="mb-0" role="status">Billing details saved.</p>
        <form v-else class="d-flex flex-column gap-4" @submit.prevent="saved = true">
          <Field orientation="horizontal" class="align-items-center justify-content-between">
            <div>
              <FieldLabel for="is-company" class="mb-0">Company purchase</FieldLabel>
              <FieldDescription class="mb-0">Adds tax ID and company name.</FieldDescription>
            </div>
            <Switch id="is-company" v-model="company" />
          </Field>

          <FieldGroup>
            <template v-if="company">
              <Field>
                <FieldLabel for="company-name">Company name</FieldLabel>
                <Input id="company-name" autocomplete="organization" required />
              </Field>
              <Row :gutter="3">
                <Col :span="12" :md="6">
                  <Field>
                    <FieldLabel>Tax region</FieldLabel>
                    <Select default-value="ke">
                      <SelectTrigger aria-label="Tax region">
                        <SelectValue placeholder="Region" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ke">Kenya (VAT)</SelectItem>
                        <SelectItem value="eu">European Union (VAT)</SelectItem>
                        <SelectItem value="us">United States</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </Col>
                <Col :span="12" :md="6">
                  <Field>
                    <FieldLabel for="tax-id">Tax ID / VAT</FieldLabel>
                    <Input id="tax-id" placeholder="P051234567A" />
                  </Field>
                </Col>
              </Row>
            </template>
            <Field>
              <FieldLabel for="billing-name">Billing name</FieldLabel>
              <Input id="billing-name" autocomplete="name" required />
            </Field>
            <Field>
              <FieldLabel for="invoice-email">Invoice email</FieldLabel>
              <Input id="invoice-email" type="email" autocomplete="email" required />
              <FieldDescription>PDF invoices go here each month.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel for="billing-address">Billing address</FieldLabel>
              <Input id="billing-address" autocomplete="street-address" required />
            </Field>
          </FieldGroup>

          <Button type="submit" class="align-self-start">Save details</Button>
        </form>
      </CardContent>
    </Card>
  </main>
</template>
