<script setup lang="ts">
import { ref } from "vue";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const sent = ref(false);
</script>

<template>
  <section class="d-flex min-vh-100 align-items-center px-7 py-11">
    <Row :gutter="7" class="align-items-center w-100">
      <Col :span="12" :lg="6">
        <div class="d-flex flex-column gap-4" style="max-width: 32rem">
          <h1 class="mb-0" style="font-size: clamp(2.25rem, 4vw, 3.5rem); letter-spacing: -0.035em; line-height: 1.08; font-weight: 600">
            A short letter, once a month
          </h1>
          <p class="fg-3 mb-0" style="font-size: 1.0625rem; line-height: 1.6">
            The form is the second column. Ask for one thing, and say what the person gets back.
          </p>
        </div>
      </Col>
      <Col :span="12" :lg="5">
        <Card>
          <CardHeader>
            <CardTitle>{{ sent ? "You are on the list" : "Send me the letter" }}</CardTitle>
            <CardDescription>
              {{
                sent
                  ? "The first one arrives on the first Monday of the month."
                  : "One email a month. No product pitches, and you can leave any time."
              }}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button v-if="sent" variant="outline" type="button" @click="sent = false">Use a different address</Button>
            <form v-else @submit.prevent="sent = true">
              <FieldGroup>
                <Field>
                  <FieldLabel for="letter-email">Email</FieldLabel>
                  <Input id="letter-email" type="email" placeholder="amina@acme.com" autocomplete="email" required />
                </Field>
                <Field>
                  <Button type="submit">Send it to me</Button>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </Col>
    </Row>
  </section>
</template>
