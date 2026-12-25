<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const sent = ref(false);
</script>

<template>
  <section class="px-7 py-11">
    <Row :gutter="6">
      <Col :span="12" :lg="4">
        <h2 class="mb-3" style="letter-spacing: -0.03em">Write to the team</h2>
        <p class="mb-3">Product questions go to the people who build it.</p>
        <p class="mb-1">
          <a href="mailto:hello@acme.com">hello@acme.com</a>
        </p>
        <p class="fg-3 mb-0">14 Moi Avenue, Nairobi</p>
      </Col>
      <Col :span="12" :lg="7">
        <div v-if="sent" class="border-top pt-4">
          <h3 class="h4 mb-2">We have it</h3>
          <p class="mb-3">A reply comes from a person, on a weekday.</p>
          <Button type="button" variant="outline" @click="sent = false">Write another note</Button>
        </div>
        <form v-else class="d-flex flex-column gap-4 border-top pt-4" @submit.prevent="sent = true">
          <FieldGroup>
            <Field>
              <FieldLabel for="contact-name">Name</FieldLabel>
              <Input id="contact-name" required autocomplete="name" />
            </Field>
            <Field>
              <FieldLabel for="contact-email">Email</FieldLabel>
              <Input id="contact-email" type="email" required autocomplete="email" />
            </Field>
            <Field>
              <FieldLabel for="contact-note">Note</FieldLabel>
              <Textarea id="contact-note" required :rows="5" />
            </Field>
          </FieldGroup>
          <Button type="submit" class="align-self-start">Send the note</Button>
        </form>
      </Col>
    </Row>
  </section>
</template>
