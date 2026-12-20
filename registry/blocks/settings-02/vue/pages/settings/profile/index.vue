<script setup lang="ts">
import { ref } from "vue";
import { Camera } from "@lucide/vue";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const saved = ref(false);
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 52rem">
    <header class="border-bottom pb-4 mb-5">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Profile</h1>
      <p class="fg-3 mb-0">How you appear to teammates across the workspace.</p>
    </header>

    <form class="d-flex flex-column gap-5" @submit.prevent="saved = true">
      <Row class="g-5 align-items-start">
        <Col :span="12" :md="4">
          <div class="d-flex flex-column align-items-start gap-3">
            <Avatar style="width: 5.5rem; height: 5.5rem">
              <AvatarImage src="/placeholder.svg" alt="" />
              <AvatarFallback class="fs-xl">AO</AvatarFallback>
            </Avatar>
            <div>
              <p class="fw-medium mb-1">Avatar</p>
              <p class="fg-3 small mb-3">PNG or JPG up to 2 MB. Square crops work best.</p>
              <Button type="button" variant="outline" size="sm">
                <Camera :size="14" aria-hidden="true" />
                Change photo
              </Button>
            </div>
          </div>
        </Col>
        <Col :span="12" :md="8">
          <FieldGroup>
            <Field>
              <FieldLabel for="profile-name">Display name</FieldLabel>
              <Input id="profile-name" default-value="Amara Osei" required autocomplete="name" />
            </Field>
            <Field>
              <FieldLabel for="profile-title">Title</FieldLabel>
              <Input id="profile-title" default-value="Head of Product" autocomplete="organization-title" />
            </Field>
            <Field>
              <FieldLabel for="profile-bio">Bio</FieldLabel>
              <Textarea
                id="profile-bio"
                :rows="4"
                default-value="Building calm tools for busy teams. Based in Mombasa."
              />
              <FieldDescription>Shown on your profile and in mention cards. Keep it under 160 characters.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel for="profile-website">Website</FieldLabel>
              <Input id="profile-website" type="url" default-value="https://amara.dev" placeholder="https://" />
            </Field>
            <Field>
              <FieldLabel for="profile-twitter">X / Twitter</FieldLabel>
              <Input id="profile-twitter" default-value="@amaraosei" class="font-monospace" />
            </Field>
          </FieldGroup>
        </Col>
      </Row>

      <div class="d-flex align-items-center gap-3 border-top pt-4">
        <Button type="submit">Save profile</Button>
        <span v-if="saved" role="status" class="fg-3 small">Profile updated.</span>
      </div>
    </form>
  </main>
</template>
