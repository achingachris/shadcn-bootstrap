<script setup lang="ts">
import { ref } from "vue";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const saved = ref(false);
const requireSso = ref(true);
const weeklyEmail = ref(true);
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 62rem">
    <header class="border-bottom pb-4 mb-5">
      <p class="fg-3 small mb-1">Northwind</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Workspace settings</h1>
      <p class="fg-3 mb-0">Manage general details, authentication policies, and notifications.</p>
    </header>

    <Tabs
      default-value="general"
      orientation="vertical"
      class="flex-column md:flex-row align-items-stretch md:align-items-start gap-6"
    >
      <TabsList aria-label="Workspace settings" class="flex-shrink-0" style="min-width: 13rem">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>

      <TabsContent value="general">
        <form class="d-flex flex-column gap-4" @submit.prevent="saved = true">
          <div>
            <h2 class="h4 mb-1">General</h2>
            <p class="fg-3 small mb-0">Identity shown on invites and exported PDFs.</p>
          </div>
          <FieldGroup>
            <Field>
              <FieldLabel for="set-name">Workspace name</FieldLabel>
              <Input id="set-name" default-value="Northwind" />
            </Field>
            <Field>
              <FieldLabel for="set-domain">Verified domain</FieldLabel>
              <Input id="set-domain" default-value="northwind.com" />
              <FieldDescription>Members with this domain can join without manual approval.</FieldDescription>
            </Field>
          </FieldGroup>
          <div class="d-flex align-items-center gap-3">
            <Button type="submit">Save changes</Button>
            <span v-if="saved" role="status" class="fg-3 small">Saved.</span>
          </div>
        </form>
      </TabsContent>

      <TabsContent value="security">
        <div class="d-flex flex-column gap-4">
          <div>
            <h2 class="h4 mb-1">Security</h2>
            <p class="fg-3 small mb-0">Control how teammates sign in to Northwind.</p>
          </div>
          <div class="d-flex align-items-center justify-content-between gap-3 border-top pt-4">
            <div>
              <p id="sso-toggle" class="mb-0 fw-medium">Require SSO for company domain</p>
              <p class="fg-3 small mb-0">Redirect northwind.com accounts to Okta SAML 2.0.</p>
            </div>
            <Switch v-model="requireSso" aria-labelledby="sso-toggle" />
          </div>
        </div>
      </TabsContent>

      <TabsContent value="notifications">
        <div class="d-flex flex-column gap-4">
          <div>
            <h2 class="h4 mb-1">Notifications</h2>
            <p class="fg-3 small mb-0">Choose default delivery schedules for the workspace.</p>
          </div>
          <div class="d-flex align-items-center justify-content-between gap-3 border-top pt-4">
            <div>
              <p id="digest-toggle" class="mb-0 fw-medium">Friday summary email</p>
              <p class="fg-3 small mb-0">Send a weekly recap of approved briefs every Friday at 16:00.</p>
            </div>
            <Switch v-model="weeklyEmail" aria-labelledby="digest-toggle" />
          </div>
        </div>
      </TabsContent>

      <TabsContent value="billing">
        <div class="d-flex flex-column gap-3">
          <h2 class="h4 mb-0">Billing</h2>
          <p class="fg-3 mb-0">Team plan · 14 active seats · Renews May 1, 2027.</p>
          <div>
            <Button type="button" variant="outline">Download latest invoice</Button>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  </main>
</template>
