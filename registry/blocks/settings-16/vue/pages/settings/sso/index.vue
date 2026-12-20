<script setup lang="ts">
import { ref } from "vue";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const certificate = `-----BEGIN CERTIFICATE-----
MIIDdzCCAl+gAwIBAgIEbT...
-----END CERTIFICATE-----`;

const enabled = ref(true);
const testResult = ref<"idle" | "ok" | "fail">("idle");
const saved = ref(false);

function onSubmit() {
  saved.value = true;
  testResult.value = "idle";
}

function testConnection() {
  testResult.value = Math.random() > 0.2 ? "ok" : "fail";
}
</script>

<template>
  <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 42rem">
    <header class="border-bottom pb-4">
      <p class="fg-3 small mb-1">Settings</p>
      <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Single sign-on</h1>
      <p class="fg-3 mb-0">SAML 2.0 configuration for the northwind.com domain.</p>
    </header>

    <div class="d-flex align-items-center justify-content-between gap-3">
      <div>
        <p id="sso-enabled" class="fw-medium mb-1">Enable SSO</p>
        <p class="fg-3 small mb-0">Require company accounts to authenticate through your IdP.</p>
      </div>
      <Switch v-model="enabled" aria-labelledby="sso-enabled" />
    </div>

    <form class="d-flex flex-column gap-4" @submit.prevent="onSubmit">
      <fieldset :disabled="!enabled" class="border-0 p-0 m-0 d-flex flex-column gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel for="sso-entity">Identity provider entity ID</FieldLabel>
            <Input
              id="sso-entity"
              default-value="https://okta.northwind.com/sso/saml"
              class="font-monospace"
              required
            />
          </Field>
          <Field>
            <FieldLabel for="sso-sso-url">SSO URL</FieldLabel>
            <Input
              id="sso-sso-url"
              type="url"
              default-value="https://okta.northwind.com/app/exk123/sso/saml"
              class="font-monospace"
              required
            />
          </Field>
          <Field>
            <FieldLabel for="sso-acs">Assertion consumer service URL</FieldLabel>
            <Input
              id="sso-acs"
              readonly
              model-value="https://app.northwind.com/auth/saml/acs"
              class="font-monospace"
            />
            <FieldDescription>Paste this into your IdP application settings.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel for="sso-cert">X.509 certificate</FieldLabel>
            <Textarea id="sso-cert" :rows="5" class="font-monospace" :default-value="certificate" required />
          </Field>
        </FieldGroup>
      </fieldset>

      <div class="d-flex flex-wrap align-items-center gap-2">
        <Button type="submit" :disabled="!enabled">Save configuration</Button>
        <Button type="button" variant="outline" :disabled="!enabled" @click="testConnection">Test connection</Button>
        <span v-if="saved" role="status" class="fg-3 small">Saved.</span>
      </div>
    </form>

    <Alert v-if="testResult === 'ok'">
      <AlertTitle>Connection succeeded</AlertTitle>
      <AlertDescription>Metadata and certificate validated against Okta in 412 ms.</AlertDescription>
    </Alert>
    <Alert v-if="testResult === 'fail'" variant="destructive">
      <AlertTitle>Connection failed</AlertTitle>
      <AlertDescription>Could not fetch IdP metadata. Check the entity ID and certificate.</AlertDescription>
    </Alert>
  </main>
</template>
