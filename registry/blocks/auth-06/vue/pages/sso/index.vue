<script setup lang="ts">
import { computed, ref } from "vue";
import { ArrowRight, Building, Lock, ShieldCheck } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

type Provider = { org: string; provider: string; protocol: string };

const knownDomains: Record<string, Provider> = {
  "northwind.com": { org: "Northwind Corp", provider: "Okta", protocol: "SAML 2.0" },
  "lumen.io": { org: "Lumen Labs", provider: "Microsoft Entra ID", protocol: "OIDC" },
  "harbor.org": { org: "Harbor Health", provider: "Google Workspace", protocol: "SAML 2.0" },
};

const samples = Object.keys(knownDomains);

const standards = [
  ["SAML 2.0 & OIDC", "Connect Okta, Entra ID, Google Workspace, or OneLogin."],
  ["Domain enforcement", "Require SSO for every member on verified company domains."],
  ["SCIM provisioning", "Sync roles and deprovision seats automatically from your directory."],
];

const identifier = ref("amina@northwind.com");
const redirecting = ref(false);

const domain = computed(() => {
  const normalized = identifier.value.trim().toLowerCase();
  return normalized.includes("@") ? (normalized.split("@")[1] ?? "") : normalized;
});
const match = computed<Provider | undefined>(() => knownDomains[domain.value]);

function onSubmit() {
  redirecting.value = true;
}

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
    <div class="w-100" style="max-width: 58rem">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
        <span class="fw-semibold">Acme</span>
        <span class="d-inline-flex align-items-center gap-2 fg-3 small">
          <Lock :size="14" aria-hidden="true" />
          Enterprise single sign-on
        </span>
      </div>

      <Row :gutter="6" class="align-items-start">
        <Col :span="12" :lg="7">
          <div class="d-flex flex-column gap-4">
            <div>
              <h1 class="mb-2" style="font-size: clamp(2rem, 4vw, 3rem); letter-spacing: -0.045em; line-height: 1.02">
                Sign in with SSO
              </h1>
              <p class="fg-3 mb-0">
                Enter your work email or company domain to route to your identity provider.
              </p>
            </div>

            <div v-if="redirecting" role="status" class="border-top border-bottom py-4 d-flex flex-column gap-3">
              <div class="d-flex align-items-center gap-2">
                <ShieldCheck :size="18" aria-hidden="true" />
                <span class="fw-medium">
                  Redirecting to {{ match ? `${match.provider} (${match.org})` : domain || "your identity provider" }}
                </span>
              </div>
              <p class="fg-3 small mb-0">
                Complete authentication with your organization. You will return to Acme automatically.
              </p>
              <div>
                <Button type="button" variant="outline" size="sm" @click="redirecting = false">
                  Change workspace
                </Button>
              </div>
            </div>
            <form v-else @submit.prevent="onSubmit">
              <FieldGroup>
                <Field>
                  <FieldLabel for="sso-domain">Work email or company domain</FieldLabel>
                  <Input
                    id="sso-domain"
                    v-model="identifier"
                    type="text"
                    autocomplete="email"
                    required
                    placeholder="you@company.com"
                  />
                  <FieldDescription>
                    Try
                    <span v-for="(sample, index) in samples" :key="sample">{{ index > 0 ? ", " : "" }}<button type="button" class="btn btn-link btn-sm p-0 align-baseline" @click="identifier = sample">{{ sample }}</button></span>.
                  </FieldDescription>
                </Field>

                <div
                  v-if="match"
                  class="d-flex flex-wrap align-items-center justify-content-between gap-2 bg-1 p-3"
                  style="border-radius: var(--radius)"
                >
                  <div class="d-flex align-items-center gap-2">
                    <Building :size="16" aria-hidden="true" />
                    <span class="small fw-medium">{{ match.org }}</span>
                  </div>
                  <div class="d-flex align-items-center gap-2">
                    <Badge variant="outline">{{ match.provider }}</Badge>
                    <Badge variant="secondary">{{ match.protocol }}</Badge>
                  </div>
                </div>

                <Button type="submit" class="w-100" :disabled="!domain">
                  {{ match ? `Continue with ${match.provider}` : "Continue with SSO" }}
                  <ArrowRight :size="15" aria-hidden="true" />
                </Button>
              </FieldGroup>
            </form>

            <p class="fg-3 small mb-0">
              Not using SSO? <a href="#">Sign in with email and password</a>
            </p>
          </div>
        </Col>

        <Col :span="12" :lg="5">
          <aside :class="$style.aside">
            <p class="fg-3 small fw-medium mb-3">Directory support</p>
            <dl class="d-flex flex-column gap-4 mb-0">
              <div v-for="[title, body] in standards" :key="title" class="border-top pt-3">
                <dt class="fw-medium mb-1">{{ title }}</dt>
                <dd class="fg-3 small mb-0">{{ body }}</dd>
              </div>
            </dl>
          </aside>
        </Col>
      </Row>
    </div>
  </main>
</template>

<style module>
@layer custom {
  .aside {
    padding-top: 1.5rem;
    border-top: 1px solid var(--border);
  }

  @media (min-width: 992px) {
    .aside {
      padding-top: 0;
      padding-inline-start: 2rem;
      border-top: 0;
      border-inline-start: 1px solid var(--border);
    }
  }
}
</style>
